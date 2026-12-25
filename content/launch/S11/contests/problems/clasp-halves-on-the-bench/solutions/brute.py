import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    half = data[2:2 + n]
    at = 2 + n
    for _ in range(q):
        l, r = data[at], data[at + 1]
        at += 2
        seen = {}
        for x in half[l - 1:r]:
            seen[x] = seen.get(x, 0) + 1
        total = 0
        for x, c in seen.items():
            if x > 0:
                total += min(c, seen.get(-x, 0))
        print(total)


main()
