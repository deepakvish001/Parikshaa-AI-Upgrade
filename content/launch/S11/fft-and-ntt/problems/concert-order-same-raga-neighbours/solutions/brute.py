import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    counts = tuple(data[1:])
    n = sum(counts)
    memo = {}

    def rest(left, last):
        if not any(left):
            return {0: 1}
        key = (left, last)
        if key not in memo:
            ways = {}
            for i, have in enumerate(left):
                if have:
                    after = left[:i] + (have - 1,) + left[i + 1:]
                    for k, v in rest(after, i).items():
                        k += i == last
                        ways[k] = (ways.get(k, 0) + v) % 998244353
            memo[key] = ways
        return memo[key]

    total = rest(counts, -1)
    print(*[total.get(k, 0) for k in range(n)])


main()
