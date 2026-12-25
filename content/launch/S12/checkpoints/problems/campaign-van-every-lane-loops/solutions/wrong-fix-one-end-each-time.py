import sys


def shortest_round(n, lanes):
    # lanes holds (u, v, w). Return the smallest total length.
    near = [[] for _ in range(n + 1)]
    total = 0
    for u, v, w in lanes:
        near[u].append((v, w))
        near[v].append((u, w))
        total += w
    depth = [-1] * (n + 1)
    parent = [0] * (n + 1)
    up = [0] * (n + 1)
    looped = [False] * (n + 1)
    loops = [[] for _ in range(n + 1)]
    order = [1]
    depth[1] = 0
    stack = [(1, iter(near[1]))]
    while stack:
        v, rest = stack[-1]
        for u, w in rest:
            if depth[u] < 0:
                depth[u] = depth[v] + 1
                parent[u] = v
                up[u] = w
                order.append(u)
                stack.append((u, iter(near[u])))
                break
            if u != parent[v] and depth[u] < depth[v]:
                chain = []
                x = v
                while x != u:
                    chain.append(x)
                    looped[x] = True
                    x = parent[x]
                chain.reverse()
                loops[u].append((chain, w))
        else:
            stack.pop()

    for _ in range(n - 1):
        parity = [len(near[v]) & 1 for v in range(n + 1)]
        for v in reversed(order):
            parity[parent[v]] ^= parity[v]
    inf = 1 << 60
    best = [[0, 0, 0] for _ in range(n + 1)]
    odd = [len(near[v]) & 1 for v in range(n + 1)]
    children = [[] for _ in range(n + 1)]
    for v in order[1:]:
        if not looped[v]:
            children[parent[v]].append(v)

    def merge(a, b):
        return [a[0] + b[0],
                min(a[0] + b[1], a[1] + b[0]),
                min(a[0] + b[2], a[1] + b[1], a[2] + b[0])]

    for v in reversed(order):
        here = best[v]
        for c in children[v]:
            w = up[c]
            val = [best[c][k] + (w if (odd[c] + k) & 1 else 0) for k in range(3)]
            here = merge(here, val)
            odd[v] ^= odd[c]
        for chain, closing in loops[v]:
            w = up[chain[0]]
            state = [0, inf, inf, w, inf, inf]
            last = len(chain) - 1
            for i, x in enumerate(chain):
                w = up[chain[i + 1]] if i < last else closing
                new = [inf] * 6
                for bit in (0, 1):
                    for used in range(3):
                        cost = state[bit * 3 + used]
                        if cost >= inf:
                            continue
                        for k in range(3 - used):
                            turned = bit ^ odd[x] ^ (k & 1)
                            value = cost + best[x][k] + (w if turned else 0)
                            slot = turned * 3 + used + k
                            if value < new[slot]:
                                new[slot] = value
                state = new
                odd[v] ^= odd[x]
            here = merge(here, [min(state[k], state[3 + k]) for k in range(3)])
        best[v] = here  # viz: done
    return total + best[1][2]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    lanes = [tuple(data[2 + 3 * i: 5 + 3 * i]) for i in range(m)]
    print(shortest_round(n, lanes))


main()
