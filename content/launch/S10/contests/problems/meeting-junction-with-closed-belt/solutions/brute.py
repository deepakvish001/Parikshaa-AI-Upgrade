import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    par = [0, 0] + data[2:n + 1]
    w = [0] + data[n + 1:2 * n + 1]
    rest = data[2 * n + 1:]
    near = [[] for _ in range(n + 1)]
    for i in range(2, n + 1):
        near[i].append(par[i])
        near[par[i]].append(i)

    def below(x, top):
        while x:
            if x == top:
                return True
            x = par[x]
        return False

    for k in range(q):
        v, u = rest[2 * k], rest[2 * k + 1]
        inside = [x for x in range(1, n + 1) if below(x, v) and not (u and below(x, u))]
        allowed = set(inside)
        best = None
        for m in inside:
            dist = {m: 0}
            order = [m]
            for x in order:
                for y in near[x]:
                    if y in allowed and y not in dist:
                        dist[y] = dist[x] + 1
                        order.append(y)
            cost = sum(w[x] * dist[x] for x in inside)
            steps = 0
            x = m
            while x != v:
                x = par[x]
                steps += 1
            key = (cost, steps, m)
            if best is None or key < best:
                best = key
        print(best[2])


main()
