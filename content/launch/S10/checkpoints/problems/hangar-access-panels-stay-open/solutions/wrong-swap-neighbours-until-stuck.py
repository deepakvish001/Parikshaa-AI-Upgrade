import sys


def main():
    data = iter(map(int, sys.stdin.buffer.read().split()))
    n, m = next(data), next(data)
    d = [next(data) for _ in range(n)]
    panels = {}
    for _ in range(m):
        w, k = next(data), next(data)
        mask = 0
        for _ in range(k):
            mask |= 1 << (next(data) - 1)
        panels[mask] = panels.get(mask, 0) + w
    items = list(panels.items())[:600]
    full = (1 << n) - 1

    def cost(order):
        done, total = 0, 0
        for j in order:
            after = done | 1 << j
            total += d[j] * sum(w for p, w in items if p & after and p & (full ^ done))
            done = after
        return total

    order = list(range(n))
    low = cost(order)
    changed = True
    rounds = 0
    while changed and rounds < 6:
        changed = False
        rounds += 1
        for i in range(n - 1):
            order[i], order[i + 1] = order[i + 1], order[i]
            value = cost(order)
            if value < low:
                low, changed = value, True
            else:
                order[i], order[i + 1] = order[i + 1], order[i]
    done, total = 0, 0
    for j in order:
        after = done | 1 << j
        total += d[j] * sum(w for p, w in panels.items() if p & after and p & (full ^ done))
        done = after
    print(total)


main()
