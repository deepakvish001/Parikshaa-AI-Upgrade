import sys


def main():
    data = sys.stdin.read().split()
    R, C, K, T, W = map(int, data[:5])
    cost = [[int(v) for v in data[5 + p * (K + 1):5 + (p + 1) * (K + 1)]] for p in range(R * C)]
    near = [[] for _ in range(R * C)]
    for p in range(R * C):
        for q in ([p + 1] if p % C + 1 < C else []) + ([p + C] if p + C < R * C else []):
            near[p].append(q)
            near[q].append(p)
    pick = [min(range(K + 1), key=row.__getitem__) for row in cost]
    changed = True
    while changed:
        changed = False
        for p in range(R * C):
            def price(x):
                return cost[p][x] + sum(W * abs(x + pick[q] - T) for q in near[p])
            x = min(range(K + 1), key=price)
            if price(x) < price(pick[p]):
                pick[p] = x
                changed = True
    total = sum(cost[p][pick[p]] for p in range(R * C))
    total += sum(W * abs(pick[p] + pick[q] - T) for p in range(R * C) for q in near[p] if q > p)
    print(total)


main()
