import sys


def convoy_pairs(n, m, a, u, v, w):
    # a[0] belongs to village 1. Return the number of pairs that can convoy.
    dsu = list(range(n + 1))
    size = [1] * (n + 1)
    head = list(range(n + 1))
    tail = list(range(n + 1))
    nxt = [0] * (n + 1)

    def find(x):
        while dsu[x] != x:
            dsu[x] = dsu[dsu[x]]
            x = dsu[x]
        return x

    merges = []
    for i in sorted(range(m), key=w.__getitem__):
        p, r = find(u[i]), find(v[i])
        if p == r:
            continue
        if size[p] < size[r]:
            p, r = r, p
        merges.append((head[p], size[p], head[r], size[r], w[i]))  # viz: merge
        nxt[tail[p]] = head[r]
        tail[p] = tail[r]
        size[p] += size[r]
        dsu[r] = p
    order = []
    for root in range(1, n + 1):
        if find(root) == root:
            t = head[root]
            while t:
                order.append(t)
                t = nxt[t]
    pos = [0] * (n + 1)
    for i, t in enumerate(order, 1):
        pos[t] = i
    top = [0] * (n + 1)
    for big_head, big, small_head, small, weight in merges:
        top[find(big_head)] = max(top[find(big_head)], weight)
    merges = [(bh, b, sh, s, top[find(bh)]) for bh, b, sh, s, weight in merges]
    total = 0
    queries = []
    for big_head, big, small_head, small, weight in merges:
        lo = pos[big_head]
        start = pos[small_head] - 1
        for t in order[start:start + small]:
            need = weight - a[t - 1]
            if need <= 0:
                total += big
            else:
                queries.append((need, lo, lo + big - 1))
    queries.sort(reverse=True)
    strong = sorted(range(1, n + 1), key=lambda t: a[t - 1], reverse=True)
    tree = [0] * (n + 1)
    k = 0
    for need, lo, hi in queries:
        while k < n and a[strong[k] - 1] >= need:
            i = pos[strong[k]]
            k += 1
            while i <= n:
                tree[i] += 1
                i += i & -i
        i = hi
        while i:
            total += tree[i]
            i &= i - 1
        i = lo - 1
        while i:
            total -= tree[i]
            i &= i - 1
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    t = 2 + n
    print(convoy_pairs(n, m, data[2:t], data[t::3], data[t + 1::3], data[t + 2::3]))


main()
