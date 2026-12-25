import sys


def main():
    m, a, t = map(int, sys.stdin.read().split())
    seen = set()
    total = 0
    for x in range(m):
        if x in seen:
            continue
        length = 0
        at = x
        while at not in seen:
            seen.add(at)
            at = at * a % m
            length += 1
        if length <= t:
            total += 1
    print(total)


main()
