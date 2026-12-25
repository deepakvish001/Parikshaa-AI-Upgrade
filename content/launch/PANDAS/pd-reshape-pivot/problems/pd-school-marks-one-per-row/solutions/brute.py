import sys
d = iter(sys.stdin.read().split())
for _ in range(int(next(d))):
    s = int(next(d))
    k = int(next(d))
    subs = [next(d) for _ in range(k)]
    rows = []
    for _ in range(s):
        name = next(d)
        for sub in subs:
            v = next(d)
            if v != "-":
                rows.append((name, sub, int(v)))
    rows.sort()
    print(len(rows))
    for r in rows:
        print(r[0], r[1], r[2])
