import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    start = tuple(int(x) for x in data[1:n + 1])
    mod = 998244353
    memo = {}

    def rest(left, seen):
        if seen == (1 << n) - 1:
            return 0
        key = (left, seen)
        if key not in memo:
            total = sum(left)
            value = 0
            for i in range(n):
                if left[i]:
                    after = left[:i] + (left[i] - 1,) + left[i + 1:]
                    value += left[i] * rest(after, seen | (1 << i))
            memo[key] = (1 + value * pow(total, mod - 2, mod)) % mod
        return memo[key]

    print(rest(start, 0))


main()
