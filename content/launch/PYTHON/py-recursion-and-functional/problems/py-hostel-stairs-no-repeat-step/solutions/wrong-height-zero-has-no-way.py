import sys


def ways(n, last, sizes, memo):
    if n == 0:
        return 1 if last else 0
    key = (n, last)
    if key not in memo:
        total = 0
        for s in sizes:
            if s != last and s <= n:
                total += ways(n - s, s, sizes, memo)
        memo[key] = total % 1000003
    return memo[key]


def main():
    data = list(map(int, sys.stdin.read().split()))
    k, q = data[0], data[1]
    sizes = data[2:2 + k]
    memo = {}
    for n in data[2 + k:2 + k + q]:
        print(ways(n, 0, sizes, memo))


main()
