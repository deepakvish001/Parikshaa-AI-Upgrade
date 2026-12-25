import sys


MOD = 2147483647


def common_reading(n, letters, parent, asks):
    # parent[i] is the upper neighbour of corner i (parent[1] = 0). asks holds (a, b, c, d).
    base = 1000003 + secrets.randbelow(10 ** 8)
    inverse = pow(base, MOD - 2, MOD)
    power, ipower = [1] * (n + 1), [1] * (n + 1)
    for i in range(1, n + 1):
        power[i] = power[i - 1] * base % MOD
        ipower[i] = ipower[i - 1] * inverse % MOD
    depth, up, down = [0] * (n + 1), [0] * (n + 1), [0] * (n + 1)
    size, heavy = [1] * (n + 1), [0] * (n + 1)
    for v in range(1, n + 1):
        p, c = parent[v], ord(letters[v - 1]) - 96
        depth[v] = depth[p] + 1 if p else 0
        up[v] = (up[p] + c * power[depth[v]]) % MOD
        down[v] = (down[p] * base + c) % MOD
    for v in range(n, 1, -1):
        p = parent[v]
        size[p] += size[v]
        if not heavy[p] or size[v] > size[heavy[p]]:
            heavy[p] = v
    head, chain = [1] * (n + 1), {1: [1]}
    for v in range(2, n + 1):
        p = parent[v]
        if heavy[p] == v:
            head[v] = head[p]
            chain[head[v]].append(v)
        else:
            head[v] = v
            chain[v] = [v]

    def lift(v, d):
        while depth[head[v]] > d:
            v = parent[head[v]]
        return chain[head[v]][d - depth[head[v]]]

    def split(a, b):
        x, y = a, b
        while head[x] != head[y]:
            if depth[head[x]] > depth[head[y]]:
                x = parent[head[x]]
            else:
                y = parent[head[y]]
        top = x if depth[x] < depth[y] else y
        first = depth[a] - depth[top] + 1
        full = (up[a] - up[parent[top]]) * ipower[depth[top]] % MOD
        return a, b, top, first, full, first + depth[b] - depth[top]

    def prefix(walk, m):
        a, b, top, first, full, _ = walk
        if m <= first:
            w = lift(a, depth[a] - m + 1)
            return (up[a] - up[parent[w]]) * ipower[depth[w]] % MOD
        x = lift(b, depth[top] + m - first)
        tail = down[x] - down[top] * power[m - first]
        return (full * power[m - first] + tail) % MOD

    answers = []
    for a, b, c, d in asks:
        one = split(a, b)
        two = split(c, d) if depth[c] <= depth[d] else split(d, c)
        low, high = 0, min(one[5], two[5])
        while low < high:
            mid = (low + high + 1) // 2
            if prefix(one, mid) == prefix(two, mid):  # viz: probe
                low = mid
            else:
                high = mid - 1
        answers.append(low)  # viz: done
    return answers


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    parent = [0, 0] + list(map(int, data[3:n + 2]))
    rest = list(map(int, data[n + 2:]))
    asks = [tuple(rest[4 * i:4 * i + 4]) for i in range(q)]
    print("\n".join(map(str, common_reading(n, data[2], parent, asks))))


import secrets
main()
