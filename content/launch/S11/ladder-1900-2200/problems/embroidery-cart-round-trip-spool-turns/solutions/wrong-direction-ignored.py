import sys


def count_stalls(n, k, u, v, t):
    # lane i goes from u[i] to v[i] and turns the spool by t[i]. Return the number of risky stalls.
    out = [[] for _ in range(n + 1)]
    back = [[] for _ in range(n + 1)]
    for a, b, c in zip(u, v, t):
        out[a].append(b)
        out[b].append(a)
        back[b].append((a, c))
        back[a].append((b, -c))
    seen = [False] * (n + 1)
    order = []
    for s in range(1, n + 1):
        if seen[s]:
            continue
        seen[s] = True
        stack = [(s, iter(out[s]))]
        while stack:
            x, rest = stack[-1]
            for y in rest:
                if not seen[y]:
                    seen[y] = True
                    stack.append((y, iter(out[y])))
                    break
            else:
                stack.pop()
                order.append(x)
    comp = [0] * (n + 1)
    mark = [0] * (n + 1)
    size = [0] * (n + 1)
    groups = 0
    for s in reversed(order):
        if comp[s]:
            continue
        groups += 1
        comp[s] = groups
        todo = [s]
        while todo:
            x = todo.pop()
            size[groups] += 1  # viz: take
            for y, c in back[x]:
                if not comp[y]:
                    comp[y] = groups
                    mark[y] = (mark[x] - c) % k
                    todo.append(y)
    bad = [False] * (n + 1)
    for a, b, c in zip(u, v, t):
        if comp[a] == comp[b] and (mark[a] + c) % k != mark[b]:
            bad[comp[a]] = True  # viz: clash
    return sum(size[g] for g in range(1, groups + 1) if bad[g])


def main():
    data = sys.stdin.read().split()
    n, m, k = int(data[0]), int(data[1]), int(data[2])
    u = [int(x) for x in data[3::3]]
    v = [int(x) for x in data[4::3]]
    t = [int(x) for x in data[5::3]]
    print(count_stalls(n, k, u, v, t))


main()
