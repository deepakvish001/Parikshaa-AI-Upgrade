import sys


def main():
    data = sys.stdin.read().split()
    s = data[0]
    n = len(s)
    q = int(data[1])
    memo = {}

    def value(x):
        if x not in memo:
            best = None
            for ch in sorted(set(s)):
                y = ch + x
                c = sum(1 for p in range(n - len(y) + 1) if s[p:p + len(y)] == y)
                if c:
                    got = c - value(y)
                    if best is None or got > best:
                        best = got
            memo[x] = 0 if best is None else best
        return memo[x]

    for i in range(q):
        l, r = int(data[2 + 2 * i]), int(data[3 + 2 * i])
        print(value(s[l - 1:r]))


main()
