import sys


def ways_to_fix(code):
    # Return the number of fixes.
    n = len(code)
    rest = 0
    for i, ch in enumerate(code):
        sign = 1 if (n - 1 - i) % 2 == 0 else -1
        rest = (rest + sign * int(ch)) % 11
    count = 0
    for i, ch in enumerate(code):
        sign = 1 if (n - 1 - i) % 2 == 0 else -1
        d = int(ch)
        e = (d - sign * rest) % 11
        if e <= 9 and e != d and not (i == 0 and e == 0):  # viz: place
            count += 1
    return count


def main():
    print(ways_to_fix(sys.stdin.read().strip()))


main()
