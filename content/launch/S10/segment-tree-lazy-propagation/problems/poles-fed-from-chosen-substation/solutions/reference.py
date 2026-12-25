import sys


def wire_cost(n, pos, w, ops):
    # ops holds (1, l, r, p) or (2, l, r), all 1-based. Return the answers of type 2.
    x = [0] + pos
    sw = [0] * (n + 1)
    swx = [0] * (n + 1)
    for i in range(1, n + 1):
        sw[i] = sw[i - 1] + w[i - 1]
        swx[i] = swx[i - 1] + w[i - 1] * x[i]
    total = [0] * (4 * n)
    tag = [0] * (4 * n)

    def apply(node, a, b, p):
        m = min(max(p, a - 1), b)
        at = x[p]
        total[node] = at * (sw[m] - sw[a - 1]) - (swx[m] - swx[a - 1]) + (swx[b] - swx[m]) - at * (sw[b] - sw[m])
        tag[node] = p

    def push(node, a, mid, b):
        if tag[node]:
            apply(2 * node, a, mid, tag[node])
            apply(2 * node + 1, mid + 1, b, tag[node])
            tag[node] = 0

    def update(node, a, b, l, r, p):
        if l <= a and b <= r:
            apply(node, a, b, p)
            return
        mid = (a + b) // 2
        push(node, a, mid, b)
        if l <= mid:
            update(2 * node, a, mid, l, r, p)
        if r > mid:
            update(2 * node + 1, mid + 1, b, l, r, p)
        total[node] = total[2 * node] + total[2 * node + 1]

    def query(node, a, b, l, r):
        if l <= a and b <= r:
            return total[node]
        mid = (a + b) // 2
        push(node, a, mid, b)
        res = 0
        if l <= mid:
            res = query(2 * node, a, mid, l, r)
        if r > mid:
            res += query(2 * node + 1, mid + 1, b, l, r)
        return res

    apply(1, 1, n, 1)
    out = []
    for op in ops:
        kind, l, r = op[0], op[1], op[2]  # viz: entry
        if kind == 1:
            update(1, 1, n, l, r, op[3])
        else:
            out.append(query(1, 1, n, l, r))
    return out


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    pos = [next(data) for _ in range(n)]
    w = [next(data) for _ in range(n)]
    ops = []
    for _ in range(q):
        kind = next(data)
        size = 3 if kind == 1 else 2
        ops.append((kind, *[next(data) for _ in range(size)]))
    print(*wire_cost(n, pos, w, ops), sep="\n")


main()
