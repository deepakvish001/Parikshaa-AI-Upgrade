import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    gap = data[1]
    seen = set()
    for x in data[2:]:
        fresh = {(x,)}
        for strip in seen:
            if abs(strip[-1] - x) >= gap:
                fresh.add(strip + (x,))
        seen |= fresh
    print(len(seen) % 1000000007)


main()
