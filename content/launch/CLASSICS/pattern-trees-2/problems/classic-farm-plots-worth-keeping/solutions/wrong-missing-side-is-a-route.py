import sys


def worth_plots(n, limit, value, parent):
    # value[i] and parent[i] belong to plot i (parent[1] is 0). Return the plots that stay, in increasing order.
    total = [0] * (n + 1)
    total[1] = value[1]
    leads = [False] * (n + 1)
    for plot in range(2, n + 1):
        total[plot] = total[parent[plot]] + value[plot]
        leads[parent[plot]] = True
    none = -10**18
    onward = [0] * (n + 1)
    for plot in range(2, n + 1):
        onward[parent[plot]] += 1
    best = [none if onward[plot] == 2 else total[plot] for plot in range(n + 1)]
    for plot in range(n, 1, -1):
        best[parent[plot]] = max(best[parent[plot]], best[plot])  # viz: up
    return [plot for plot in range(1, n + 1) if best[plot] >= limit]


def main():
    data = sys.stdin.read().split()
    n, limit = int(data[0]), int(data[1])
    value = [0] + [int(x) for x in data[2:n + 2]]
    parent = [0, 0] + [int(x) for x in data[n + 2:]]
    kept = worth_plots(n, limit, value, parent)
    print(len(kept))
    if kept:
        print(*kept)


main()
