import sys


def fewest_bags(weight, cap, pairs):
    n = len(weight)
    enemy = [0] * n
    for a, b in pairs:
        enemy[a - 1] |= 1 << (b - 1)
        enemy[b - 1] |= 1 << (a - 1)
    best = [(n + 1, 0, 0)] * (1 << n)
    best[0] = (1, 0, 0)
    for s in range(1 << n):
        bags, load, last = best[s]
        for i in range(n):
            if s >> i & 1:
                continue
            if load + weight[i] <= cap and not enemy[i] & last:
                new = (bags, load + weight[i], last | 1 << i)
            else:
                new = (bags + 1, weight[i], 1 << i)
            t = s | 1 << i
            if new[:2] < best[t][:2]:
                best[t] = new
    return best[-1][0]


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, m, cap = d[:3]
    pairs = [(d[3 + n + 2 * i], d[4 + n + 2 * i]) for i in range(m)]
    print(fewest_bags(d[3:3 + n], cap, pairs))


main()
