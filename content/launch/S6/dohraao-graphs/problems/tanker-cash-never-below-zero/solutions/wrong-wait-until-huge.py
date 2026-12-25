import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, c = data[:3]
    roads = [data[3 + 3 * i:6 + 3 * i] for i in range(m)]
    cap = c + n * max([abs(w) for u, v, w in roads], default=0)
    leads = {n}
    for _ in range(n):
        for u, v, w in roads:
            if v in leads:
                leads.add(u)
    best = [-1] * (n + 1)
    best[1] = c
    changed = True
    while changed:
        changed = False
        for u, v, w in roads:
            if best[u] >= 0 and best[u] + w >= 0 and best[u] + w > best[v] and best[v] <= cap:
                best[v] = best[u] + w
                changed = True
                if best[v] > cap and v in leads:
                    print(-2)
                    return
    print(best[n])


main()
