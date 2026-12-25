import sys
d = sys.stdin.read().split()
i = 1
for _ in range(int(d[0])):
    n = int(d[i]); i += 1
    rows = [(d[i + 2 * k], d[i + 2 * k + 1]) for k in range(n)]
    i += 2 * n
    kept = []
    for a in range(n):
        later = False
        for b in range(a + 1, n):
            if int(rows[b][0]) == int(rows[a][0]):
                later = True
                break
        if not later:
            kept.append(rows[a][0] + ":" + rows[a][1])
    print(" ".join(kept))
