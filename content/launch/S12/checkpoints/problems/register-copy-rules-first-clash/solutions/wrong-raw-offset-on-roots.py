import sys


def first_clash(n, rules):
    # rules holds (a, b, len, d) with pages counted from 1. Return (t, f).
    levels = n.bit_length()
    parent = [list(range(n)) for _ in range(levels)]
    gap = [[0] * n for _ in range(levels)]
    weight = [[1] * n for _ in range(levels)]
    free = n
    for number, (a, b, ln, d) in enumerate(rules, 1):
        before = free
        k = ln.bit_length() - 1
        tail = ln - (1 << k)
        todo = [(k, a - 1, b - 1), (k, a - 1 + tail, b - 1 + tail)]
        while todo:
            k, x, y = todo.pop()
            up = parent[k]
            off = gap[k]
            need = d
            u = x
            while up[u] != u:
                p = up[u]
                if up[p] != p:
                    off[u] += off[p]
                    up[u] = up[p]
                need += off[u]
                u = up[u]
            v = y
            while up[v] != v:
                p = up[v]
                if up[p] != p:
                    off[v] += off[p]
                    up[v] = up[p]
                need -= off[v]
                v = up[v]
            if u == v:
                if need:
                    return number, before  # viz: clash
                continue
            size = weight[k]
            if size[u] < size[v]:
                u, v, need = v, u, -need
            up[v] = u
            off[v] = d if need >= 0 else -d
            size[u] += size[v]
            if k:
                half = 1 << (k - 1)
                todo.append((k - 1, x, y))
                todo.append((k - 1, x + half, y + half))
            else:
                free -= 1  # viz: join
    return 0, free


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[:2]
    rules = [tuple(data[2 + 4 * i: 6 + 4 * i]) for i in range(q)]
    print(*first_clash(n, rules))


main()
