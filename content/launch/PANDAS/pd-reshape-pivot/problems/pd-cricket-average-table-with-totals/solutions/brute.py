import sys
d = iter(sys.stdin.read().split())
for _ in range(int(next(d))):
    n = int(next(d))
    cells = {}
    players = set()
    grounds = set()
    for _ in range(n):
        p = next(d)
        g = next(d)
        r = int(next(d))
        players.add(p)
        grounds.add(g)
        for key in ((p, g), (p, "Total"), ("Total", g), ("Total", "Total")):
            cells.setdefault(key, []).append(r)
    cols = sorted(grounds) + ["Total"]
    print("player", *cols)
    for p in sorted(players) + ["Total"]:
        out = [p]
        for g in cols:
            v = cells.get((p, g))
            out.append("-" if v is None else "%.2f" % (sum(v) / len(v)))
        print(*out)
