import sys


def most_beads(n, boss, make, need, lane):
    # lists use the indexes 1..n; boss[i] < i. Return the largest number of used beads.
    rest = [[0] for _ in range(n + 1)]  # the joined children of a laboratory
    f = [0]
    for v in range(n, 0, -1):
        g = rest[v]
        stay, away, c = need[v], make[v], lane[v]
        f = [g[0] + stay]
        for k in range(1, len(g)):
            x = g[k] + stay + c * k
            y = g[k - 1] + away
            f.append(x if x < y else y)
        f.append(g[-1] + away)
        rest[v] = f  # viz: lab
        if v > 1:
            small, big = rest[boss[v]], f
            if len(small) > len(big):
                small, big = big, small
            if len(small) == 1:
                rest[boss[v]] = [small[0] + y for y in big]
            else:
                out = [10 ** 18] * (len(small) + len(big) - 1)
                for i, x in enumerate(small):
                    for j, y in enumerate(big, i):
                        if x + y < out[j]:
                            out[j] = x + y
                rest[boss[v]] = out
            rest[v] = None
    return min(f)


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n = data[0]
    boss = [0, 0] + data[1:n]
    make = [0] + data[n:2 * n]
    need = [0] + data[2 * n:3 * n]
    lane = [0] + data[3 * n:4 * n]
    print(most_beads(n, boss, make, need, lane))


main()
