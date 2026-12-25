import sys


def main():
    data = sys.stdin.read().split()
    n, m, a, b = int(data[0]), int(data[1]), int(data[2]), int(data[3])
    colour = data[4]
    need = [0] * n
    for i in range(m):
        u, v = int(data[5 + 2 * i]) - 1, int(data[6 + 2 * i]) - 1
        need[v] |= 1 << u
    price = {"R": a, "B": b}
    best = {(0, "-"): 0}
    for mask in range(1 << n):
        for last in "-RB":
            if (mask, last) not in best:
                continue
            for i in range(n):
                if mask >> i & 1 or need[i] & mask != need[i]:
                    continue
                c = colour[i]
                cost = best[(mask, last)] + (price[c] if c != last else 0)
                key = (mask | 1 << i, c)
                if cost < best.get(key, 10**30):
                    best[key] = cost
    full = (1 << n) - 1
    print(min(best[(full, c)] for c in "RB" if (full, c) in best))


main()
