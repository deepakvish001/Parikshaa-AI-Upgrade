import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, c = data[:3]
    roads = [data[3 + 3 * i:6 + 3 * i] for i in range(m)]
    cap = c + n * max([abs(w) for u, v, w in roads], default=0)
    out = {}
    for u, v, w in roads:
        out.setdefault(u, []).append((v, w))
    leads = {n}
    for _ in range(n):
        for u, v, w in roads:
            if v in leads:
                leads.add(u)
    seen = {(1, c)}
    stack = [(1, c)]
    best = -1
    while stack:
        u, cash = stack.pop()
        if cash > cap:
            if u in leads:
                print(-2)
                return
            continue
        if u == n:
            best = max(best, cash)
        for v, w in out.get(u, []):
            if cash + w >= 0 and (v, cash + w) not in seen:
                seen.add((v, cash + w))
                stack.append((v, cash + w))
    print(best)


main()
