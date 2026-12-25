import sys


def worst_cut(n, kind, cables):
    g = [[] for _ in range(n + 1)]
    for i, (u, v) in enumerate(cables):
        g[u].append((v, i))
        g[v].append((u, i))
    wards, labs = kind.count("W"), kind.count("L")
    w = [0] + [int(c == "W") for c in kind]
    l = [0] + [int(c == "L") for c in kind]
    size = [1] * (n + 1)
    balance = -1
    index, low = [0] * (n + 1), [0] * (n + 1)
    index[1] = low[1] = 1
    clock = 1
    best = 0
    work = [(1, -1, iter(g[1]))]
    while work:
        x, came, rest = work[-1]
        for y, i in rest:
            if i == came:
                continue
            if not index[y]:
                clock += 1
                index[y] = low[y] = clock
                work.append((y, i, iter(g[y])))
                break
            low[x] = min(low[x], index[y])
        else:
            work.pop()
            if work:
                p = work[-1][0]
                low[p] = min(low[p], low[x])
                if low[x] > index[p] and size[x] * (n - size[x]) > balance:
                    balance = size[x] * (n - size[x])
                    best = w[x] * (labs - l[x]) + (wards - w[x]) * l[x]
                size[p] += size[x]
                w[p] += w[x]
                l[p] += l[x]  # viz: up
    return best


def main():
    d = sys.stdin.read().split()
    n, m = int(d[0]), int(d[1])
    cables = [(int(d[3 + 2 * i]), int(d[4 + 2 * i])) for i in range(m)]
    print(worst_cut(n, d[2], cables))


main()
