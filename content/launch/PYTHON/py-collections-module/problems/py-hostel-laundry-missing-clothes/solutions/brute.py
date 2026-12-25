import sys

data = sys.stdin.read().split()
n = int(data[0])
ev = [(data[1 + 3 * i], int(data[2 + 3 * i]), data[3 + 3 * i]) for i in range(n)]
gave = {}
came = {}
for i, (k, r, it) in enumerate(ev):
    if k == "G":
        gave.setdefault(r, {}).setdefault(it, []).append(i)
    else:
        came.setdefault(r, {}).setdefault(it, []).append(i)
any_line = False
for r in sorted(gave):
    rows = []
    for it in gave[r]:
        c = len(gave[r][it]) - len(came.get(r, {}).get(it, []))
        if c > 0:
            rows.append((-c, gave[r][it][0], it))
    if rows:
        any_line = True
        print(str(r) + ": " + " ".join(it + "=" + str(-c) for c, first, it in sorted(rows)))
if not any_line:
    print("all returned")
