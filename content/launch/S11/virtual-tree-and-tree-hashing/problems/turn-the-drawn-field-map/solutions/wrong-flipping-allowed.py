import sys


def same_drawing(n, first, second):
    # first[v] and second[v] are the neighbours of v in clockwise order. Return True or False.
    known = {}

    def least_turn(ring):
        i, j, k, m = 0, 1, 0, len(ring)
        while i < m and j < m and k < m:
            a, b = ring[(i + k) % m], ring[(j + k) % m]
            if a == b:
                k += 1
                continue
            if a > b:
                i += k + 1
            else:
                j += k + 1
            if i == j:
                j += 1
            k = 0
        return min(i, j)

    def names(adj):
        left = [len(a) for a in adj]
        layer = [v for v in range(1, n + 1) if left[v] <= 1]
        remain = n
        while remain > 2:
            remain -= len(layer)
            following = []
            for v in layer:
                for u in adj[v]:
                    left[u] -= 1
                    if left[u] == 1:
                        following.append(u)
            layer = following
        centres = layer
        found = []
        for root in centres:
            above = [0] * (n + 1)
            order = [root]
            for v in order:
                for u in adj[v]:
                    if u != above[v]:
                        above[u] = v
                        order.append(u)
            name = [0] * (n + 1)
            for i in range(n - 1, 0, -1):
                v = order[i]
                at = adj[v].index(above[v])
                kids = tuple(name[u] for u in adj[v][at + 1 :] + adj[v][:at])
                name[v] = known.setdefault(kids, len(known))
            ring = [name[u] for u in adj[root]]
            turn = least_turn(ring)
            code = (-1,) + tuple(ring[turn:] + ring[:turn])
            found.append(known.setdefault(code, len(known)))  # viz: root
        return found

    one = names(first)
    two = names(second)
    return min(one) in (min(two), min(names([a[::-1] for a in second])))


def main():
    data = iter(map(int, sys.stdin.buffer.read().split()))
    for _ in range(next(data)):
        n = next(data)
        first = [[]] + [[next(data) for _ in range(next(data))] for _ in range(n)]
        second = [[]] + [[next(data) for _ in range(next(data))] for _ in range(n)]
        print("YES" if same_drawing(n, first, second) else "NO")


main()
