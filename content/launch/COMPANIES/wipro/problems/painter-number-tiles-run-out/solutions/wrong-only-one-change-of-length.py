import sys


def last_painted(first, tiles):
    # Return the last house that gets its full number, or 0.
    house = first
    digits = len(str(first))  # viz: start
    end = 10 ** digits
    while True:
        here = end - house
        take = min(here, tiles // digits)  # viz: block
        house += take
        tiles -= take * digits
        if take < here or digits > len(str(first)):
            if take == here:
                house += tiles // digits
            break
        digits += 1
        end *= 10
    return house - 1 if house > first else 0  # viz: stop


def main():
    first, tiles = map(int, sys.stdin.read().split())
    print(last_painted(first, tiles))


main()
