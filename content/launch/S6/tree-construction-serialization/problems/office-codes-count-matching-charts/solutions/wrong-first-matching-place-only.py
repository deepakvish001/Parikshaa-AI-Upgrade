import sys


def count_charts(first, second):
    # Return the number of charts modulo 1000000007.
    mod = 1000000007
    memo = {}

    def ways(a, b, size):
        if size == 0:
            return 1
        key = (a, b, size)
        if key in memo:
            return memo[key]
        total = 0
        for k in range(size):
            if second[b + k] == first[a]:
                total += ways(a + 1, b, k) * ways(a + 1 + k, b + k + 1, size - 1 - k)
                break
        memo[key] = total % mod  # viz: save
        return memo[key]

    return ways(0, 0, len(first))


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    print(count_charts(data[1 : n + 1], data[n + 1 :]))


main()
