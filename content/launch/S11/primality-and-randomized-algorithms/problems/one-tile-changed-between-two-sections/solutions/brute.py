import sys
from collections import Counter


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    colour = data[2:2 + n]
    at = 2 + n
    for _ in range(q):
        a, b, length = data[at:at + 3]
        at += 3
        first = Counter(colour[a - 1:a - 1 + length])
        second = Counter(colour[b - 1:b - 1 + length])
        extra = first - second
        missing = second - first
        if not extra and not missing:
            print(0, 0)
        elif sum(extra.values()) == 1 and sum(missing.values()) == 1:
            print(next(iter(extra)), next(iter(missing)))
        else:
            print(-1, -1)


main()
