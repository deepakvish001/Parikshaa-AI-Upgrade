import sys


def count_trios(n, limit, height):
    # Return the number of ways modulo 998244353.
    MOD = 998244353
    h = sorted(height)
    size = limit + 1
    ways = {(0, 0): [1] + [0] * limit}
    for i in range(n):
        step = h[i] - h[i - 1] if i else 0
        left = n - i - 1
        new = {}

        def put(one, two, row, times):
            if 2 * one + two > left:
                return
            add = row if times == 1 else [v * times for v in row]
            old = new.get((one, two))
            new[(one, two)] = add if old is None else list(map(operator.add, old, add))

        for (one, two), row in ways.items():
            cost = (one + two) * step
            if cost > limit:
                continue
            if cost:
                row = [0] * cost + row[: size - cost]
            put(one + 1, two, row, 1)
            if one:
                put(one - 1, two + 1, row, one)
            if two:
                put(one, two - 1, row, two)
        ways = {key: [v % MOD for v in row] for key, row in new.items()}  # viz: dancer
    return sum(ways.get((0, 0), [])[:limit]) % MOD


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, limit = data[0], data[1]
    print(count_trios(n, limit, data[2:]))


import operator
main()
