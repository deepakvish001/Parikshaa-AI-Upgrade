import sys


def join(a, b):
    s, lo, hi, fall = a
    t, lo2, hi2, fall2 = b
    return (s + t, min(lo, s + lo2), max(hi, s + hi2), max(fall, fall2, hi - s - lo2))


def send_signals(n, C, parent, w, queries):
    # parent[i], w[i] for i = 2..n. queries: (1, i, w) or (2, u, v, s). Return the answers of type 2.
    depth = [0] * (n + 1)
    size = [1] * (n + 1)
    heavy = [0] * (n + 1)
    for i in range(2, n + 1):
        depth[i] = depth[parent[i]] + 1
    for i in range(n, 1, -1):
        p = parent[i]
        size[p] += size[i]
        if heavy[p] == 0 or size[i] > size[heavy[p]]:
            heavy[p] = i
    head = [0] * (n + 1)
    pos = [0] * (n + 1)
    at = 0
    for i in range(1, n + 1):
        if i == 1 or heavy[parent[i]] != i:
            v = i
            while v:
                head[v], pos[v] = i, at
                at += 1
                v = heavy[v]
    P = 1
    while P < n:
        P *= 2
    none = (0, 0, 0, 0)
    fwd = [none] * (2 * P)
    back = [none] * (2 * P)

    def leaf(x):
        return (x, min(0, x), max(0, x), max(0, -x))

    for i in range(2, n + 1):
        fwd[P + pos[i]] = back[P + pos[i]] = leaf(w[i])
    for k in range(P - 1, 0, -1):
        fwd[k] = join(fwd[2 * k], fwd[2 * k + 1])
        back[k] = join(back[2 * k + 1], back[2 * k])

    def pieces(l, r):
        left, right = [], []
        l += P
        r += P + 1
        while l < r:
            if l & 1:
                left.append(l)
                l += 1
            if r & 1:
                r -= 1
                right.append(r)
            l >>= 1
            r >>= 1
        return left + right[::-1]

    answers = []
    for query in queries:
        if query[0] == 1:
            k = P + pos[query[1]]
            fwd[k] = back[k] = leaf(query[2])
            k //= 2
            while k:
                fwd[k] = join(fwd[2 * k], fwd[2 * k + 1])
                back[k] = join(back[2 * k + 1], back[2 * k])
                k //= 2
            continue
        _, u, v, x = query
        walk = []
        later = []
        while head[u] != head[v]:
            if depth[head[u]] >= depth[head[v]]:
                walk.extend((back, k) for k in reversed(pieces(pos[head[u]], pos[u])))
                u = parent[head[u]]
            else:
                later.append((pos[head[v]], pos[v]))
                v = parent[head[v]]
        if pos[u] > pos[v]:
            walk.extend((back, k) for k in reversed(pieces(pos[v] + 1, pos[u])))
        elif pos[v] > pos[u]:
            later.append((pos[u] + 1, pos[v]))
        for l, r in reversed(later):
            walk.extend((fwd, k) for k in pieces(l, r))
        for tree, k in walk:
            total, lo, hi, fall = tree[k]
            if x + lo < 0 or fall > C:
                x = -1
                break
            x = min(x + total, C + total - hi)  # viz: piece
        answers.append(x)
    return answers


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q, C = next(data), next(data), next(data)
    parent = [0, 0] + [next(data) for _ in range(n - 1)]
    w = [0, 0] + [next(data) for _ in range(n - 1)]
    queries = []
    for _ in range(q):
        kind = next(data)
        if kind == 1:
            queries.append((1, next(data), next(data)))
        else:
            queries.append((2, next(data), next(data), next(data)))
    for answer in send_signals(n, C, parent, w, queries):
        print(answer)


main()
