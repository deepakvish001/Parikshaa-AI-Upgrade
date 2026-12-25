import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = tuple(int(x) for x in data[2:2 + n])
    memo = {}

    def moves(s):
        for i in range(k, n):
            for t in range(1, s[i] + 1):
                v = list(s)
                v[i] -= t
                v[i - k] += t
                yield tuple(v)

    def win(s):
        if s not in memo:
            memo[s] = any(not win(v) for v in moves(s))
        return memo[s]

    print(sum(1 for v in moves(a) if not win(v)))


main()
