import sys


def road_cost(n, m, jars, right, down):
    # -1 in right or down: no road can be built there. Return the smallest price or -1.
    far = 10 ** 15
    size = 1 << m
    # bit j: a road crosses the border in column j; closed / opened: no road / a road comes from the left hut
    closed = [far] * size
    closed[0] = 0
    for i in range(n):
        opened = [far] * size
        for j in range(m):
            odd = jars[i][j] % 2  # viz: hut
            r = right[i][j] if j + 1 < m and right[i][j] >= 0 else far
            d = down[i][j] if i + 1 < n and down[i][j] >= 0 else far
            bit = 1 << j
            for base in range(0, size, 2 * bit):
                for a in range(base, base + bit):
                    b = a + bit
                    x, y = closed[a], opened[b]
                    same = x if x < y else y
                    x, y = closed[b], opened[a]
                    other = x if x < y else y
                    if odd:
                        same, other = other, same
                    closed[a] = same
                    opened[b] = same + r + d
                    opened[a] = other + r
                    closed[b] = other + d
    return closed[0] if closed[0] < far else -1


def main():
    rest = iter(map(int, sys.stdin.read().split()))
    n, m = next(rest), next(rest)
    jars = [[next(rest) for _ in range(m)] for _ in range(n)]
    right = [[next(rest) for _ in range(m - 1)] for _ in range(n)]
    down = [[next(rest) for _ in range(m)] for _ in range(n - 1)]
    print(road_cost(n, m, jars, right, down))


main()
