import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    t = [int(x) for x in data[2:]]
    full = (1 << n) - 1
    cost = [0] * (full + 1)
    for mask in range(1, full + 1):
        total = 0
        size = 0
        for i in range(n):
            if mask >> i & 1:
                total += t[i]
                size += 1
        cost[mask] = total * size
    best = {0: 0}
    for _ in range(k):
        after = {}
        for done, value in best.items():
            rest = full ^ done
            if rest == 0:
                continue
            low = rest & -rest
            sub = rest
            while sub:
                if sub & low:
                    new = done | sub
                    c = value + cost[sub]
                    if c < after.get(new, 1 << 62):
                        after[new] = c
                sub = (sub - 1) & rest
        best = after
    print(best[full])


main()
