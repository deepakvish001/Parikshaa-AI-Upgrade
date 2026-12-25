import sys


def least_walk(n, m, par, w):
    # Island i (2..n) has a bridge of length w[i] to island par[i] < i. Return the smallest total.
    need = 2 * m
    best = [[0, 0] for _ in range(n + 1)]
    for child in range(n, 1, -1):
        p, length = par[child], w[child]
        below = best[child]
        cost = [below[k] + (length if k & 1 else 0) for k in range(len(below))]
        above = best[p]
        size = min(need + 1, len(above) + len(cost) - 1)
        merged = [10**18] * size
        few, many = (above, cost) if len(above) <= len(cost) else (cost, above)
        for a, x in enumerate(few[:size]):
            end = min(size, a + len(many))
            merged[a:end] = map(min, merged[a:end], [x + y for y in many[:end - a]])
        best[p] = merged  # viz: join
        best[child] = None
    return best[1][need]


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    par = [0, 0] + [int(x) for x in data[2::2]]
    w = [0, 0] + [int(x) for x in data[3::2]]
    print(least_walk(n, m, par, w))


main()
