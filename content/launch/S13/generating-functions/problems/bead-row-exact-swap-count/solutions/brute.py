import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    m, k = data[:2]
    layer = {tuple(data[2:]): {0: 1}}
    for _ in range(sum(data[2:])):
        after = {}
        for left, ways in layer.items():
            lighter = 0
            for i in range(m):
                if left[i]:
                    rest = left[:i] + (left[i] - 1,) + left[i + 1 :]
                    row = after.setdefault(rest, {})
                    for swaps, w in ways.items():
                        if swaps + lighter <= k:
                            row[swaps + lighter] = row.get(swaps + lighter, 0) + w
                lighter += left[i]
        layer = after
    (ways,) = layer.values()
    print(ways.get(k, 0) % 998244353)


main()
