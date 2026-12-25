import sys


def main():
    sys.setrecursionlimit(10000)
    d = list(map(int, sys.stdin.read().split()))
    a, b, e, k = d[:4]
    pairs = [(d[4 + 2 * i], a + d[5 + 2 * i]) for i in range(e)]
    deg = {}
    for u, v in pairs:
        deg[u] = deg.get(u, 0) + 1
        deg[v] = deg.get(v, 0) + 1
    days = max(max(deg.values()), (e + k - 1) // k)
    while True:
        plan = []
        load = [0] * (days + 1)
        busy = set()

        def go(i, top):
            if i == e:
                return True
            u, v = pairs[i]
            for c in range(1, min(days, top + 1) + 1):
                if load[c] < k and (u, c) not in busy and (v, c) not in busy:
                    load[c] += 1
                    busy.add((u, c))
                    busy.add((v, c))
                    plan.append(c)
                    if go(i + 1, max(top, c)):
                        return True
                    plan.pop()
                    load[c] -= 1
                    busy.discard((u, c))
                    busy.discard((v, c))
            return False

        if go(0, 0):
            print(days)
            print(*plan)
            return
        days += 1


main()
