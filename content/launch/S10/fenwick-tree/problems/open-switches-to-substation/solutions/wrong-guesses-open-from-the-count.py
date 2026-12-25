import sys


def open_switches(n, parent, ops):
    # parent[v] is the parent of point v (v >= 2); ops[k] is [t, v]. Return the type 2 answers.
    size = [1] * (n + 1)
    for v in range(n, 1, -1):
        size[parent[v]] += size[v]
    start = [1] * (n + 1)
    free = [2] * (n + 1)
    for v in range(2, n + 1):
        p = parent[v]
        start[v] = free[p]
        free[p] += size[v]
        free[v] = start[v] + 1
    tree = [0] * (n + 2)
    state = [0] * (n + 1)
    out = []
    for t, v in ops:
        if t == 1:
            seen, at = 0, start[v]
            while at > 0:
                seen += tree[at]
                at -= at & -at
            change = -1 if seen else 1
            for at, value in ((start[v], change), (start[v] + size[v], -change)):
                while at <= n:
                    tree[at] += value
                    at += at & -at
        else:
            total, at = 0, start[v]
            while at > 0:
                total += tree[at]
                at -= at & -at
            out.append(total)  # viz: ask
    return out


def main():
    d = list(map(int, sys.stdin.buffer.read().split()))
    n, q = d[0], d[1]
    parent = [0, 0] + d[2:n + 1]
    ops = [d[k:k + 2] for k in range(n + 1, n + 1 + 2 * q, 2)]
    print("\n".join(map(str, open_switches(n, parent, ops))))


main()
