import sys
d = iter(sys.stdin.read().split())
for _ in range(int(next(d))):
    p = int(next(d))
    m = int(next(d))
    cols = [next(d) for _ in range(2 * m)]
    played = {}
    for _ in range(p):
        name = next(d)
        cell = {}
        for c in cols:
            cell[c] = next(d)
        matches = sorted(int(c[5:]) for c in cols if c.startswith("runs_"))
        out = []
        for k in matches:
            if cell["runs_%d" % k] != "-":
                out.append(cell["runs_%d" % k] + "/" + cell["balls_%d" % k])
        played[name] = out
    L = max(len(v) for v in played.values())
    print(p, L)
    for name in sorted(played):
        print(name, *(played[name] + ["-"] * (L - len(played[name]))))
