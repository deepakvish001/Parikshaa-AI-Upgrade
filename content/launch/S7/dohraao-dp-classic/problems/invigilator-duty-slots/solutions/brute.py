import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    m, e = data[1:n + 1], data[n + 1:]
    def go(i, after_evening):
        if i == n:
            return 0
        best = max(go(i + 1, False), e[i] + go(i + 1, True))
        if not after_evening:
            best = max(best, m[i] + go(i + 1, False))
        return best
    print(go(0, False))


main()
