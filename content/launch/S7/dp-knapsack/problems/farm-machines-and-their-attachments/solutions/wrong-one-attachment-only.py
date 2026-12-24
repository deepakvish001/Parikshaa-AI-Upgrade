import sys


def best_gain(n, m, B, mcost, mgain, owner, acost, again):
    parts = [[] for _ in range(n)]
    for k in range(m):
        parts[owner[k] - 1].append((acost[k], again[k]))
    best = [0] * (B + 1)
    for j in range(n):
        base = mcost[j]
        if base > B:
            continue
        take = [x + mgain[j] for x in best[:B - base + 1]]
        size = len(take)
        for c, g in parts[j]:
            if c < size:
                take[c:] = [a if a > b + g else b + g for a, b in zip(take[c:], [x + mgain[j] for x in best])]
        best[base:] = [a if a > b else b for a, b in zip(best[base:], take)]
        now = best[B]  # viz: machine
    return best[B]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, B = data[0], data[1], data[2]
    mid = 3 + 2 * n
    print(best_gain(n, m, B, data[3:mid:2], data[4:mid:2], data[mid::3], data[mid + 1::3], data[mid + 2::3]))


main()
