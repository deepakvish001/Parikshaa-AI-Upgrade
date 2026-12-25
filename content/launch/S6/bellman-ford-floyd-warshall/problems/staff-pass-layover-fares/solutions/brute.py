import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[:3]
    flights = [data[3 + 3 * i:6 + 3 * i] for i in range(m)]
    at = 3 + 3 * m
    for k in range(q):
        a, b, t = data[at + 3 * k:at + 3 * k + 3]
        best = {a: 0}
        changed = True
        while changed:
            changed = False
            for u, v, w in flights:
                if u in best and (u == a or u <= t) and (v not in best or best[u] + w < best[v]):
                    best[v] = best[u] + w
                    changed = True
        print(best.get(b, -1))


main()
