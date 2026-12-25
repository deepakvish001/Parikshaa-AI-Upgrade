import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    need = data[2:2 + m]
    c = data[2 + m:]
    best = -1
    for l in range(n):
        left = need[:]
        total = sum(left)
        limit = n if best < 0 else min(n, l + best - 1)
        for r in range(l, limit):
            for j in range(m):
                if c[r] >> j & 1 and left[j]:
                    left[j] -= 1
                    total -= 1
                    break
            if total == 0:
                best = r - l + 1
                break
    print(best)


main()
