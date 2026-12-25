import sys


def horn_groups(n, blocked):
    # blocked holds pairs (u, v): village v cannot hear u. Return (parties, heralds, biggest).
    out = [set() for _ in range(n + 1)]
    into = [set() for _ in range(n + 1)]
    for u, v in blocked:
        out[u].add(v)
        into[v].add(u)

    def search(bad, roots):
        nxt = list(range(n + 2))
        ptr = [1] * (n + 1)
        order, sizes = [], []

        def find(x):
            while nxt[x] != x:
                nxt[x] = nxt[nxt[x]]
                x = nxt[x]
            return x

        for s in roots:
            if find(s) != s:
                continue
            nxt[s] = s + 1
            stack = [s]
            before = len(order)
            while stack:
                u = stack[-1]
                v = find(ptr[u])
                if v > n:
                    order.append(stack.pop())  # viz: finish
                    continue
                ptr[u] = v + 1
                if v not in bad[u]:
                    nxt[v] = v + 1  # viz: take
                    stack.append(v)
            sizes.append(len(order) - before)
        return order, sizes

    order, _ = search(out, range(1, n + 1))
    _, sizes = search(into, order[::-1])
    reached, _ = search(out, [order[-1]])
    return len(sizes), sum(1 for u in range(1, n + 1) if not out[u]), max(sizes)


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    rest = [int(x) for x in data[2:]]
    print(*horn_groups(n, list(zip(rest[0::2], rest[1::2]))))


main()
