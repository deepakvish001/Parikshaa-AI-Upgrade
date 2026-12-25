import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, w = data[0], data[1]
    kinds = [data[2 + 3 * i:5 + 3 * i] for i in range(n)]

    def go(i, rest):
        if i == n:
            return 1 if rest == 0 else 0
        s, lo, hi = kinds[i]
        total = go(i + 1, rest)
        for k in range(lo, min(hi, rest // s) + 1):
            total += go(i + 1, rest - k * s)
        return total

    print(go(0, w) % 1000000007)


main()
