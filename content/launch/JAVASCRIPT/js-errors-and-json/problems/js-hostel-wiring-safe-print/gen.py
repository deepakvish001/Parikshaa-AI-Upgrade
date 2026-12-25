import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[3]
n, top = A[1], A[2]
def build():
    rows = []
    for i in range(n):
        t = "a" if rng.random() < 0.35 else "o"
        k = rng.randint(0, top)
        vals = []
        for _ in range(k):
            vals.append(rng.choice(["n%d" % rng.randint(-99, 999), "s" + rng.choice(["a", "hi", "q\"q", "b\\c", ""]), "u", "z"]))
        rows.append([t, vals])
    for i in range(1, n):
        p = i - 1 if kind == "chain" else rng.randrange(i)
        rows[p][1].append("@%d" % i)
    for i in range(n):
        if kind in ("back", "chain", "mix") and rng.random() < 0.4:
            rows[i][1].append("@%d" % rng.randrange(i + 1))
        if kind in ("shared", "mix") and i + 1 < n and rng.random() < 0.3:
            j = rng.randrange(i + 1, n)
            rows[i][1].append("@%d" % j)
            rows[i][1].append("@%d" % j)
    for r in rows:
        r[1] = r[1][:20]
        rng.shuffle(r[1])
    return rows
def size(rows):
    opened = set()
    total = [0]
    def walk(i):
        total[0] += 4
        if total[0] > 150000 or i in opened:
            return
        opened.add(i)
        for v in rows[i][1]:
            total[0] += 14
            if v[0] == "@" and total[0] <= 150000:
                walk(int(v[1:]))
        opened.discard(i)
    walk(0)
    return total[0]
import sys
sys.setrecursionlimit(5000)
rows = build()
tries = 0
while size(rows) > 150000:
    tries += 1
    if tries % 20 == 0:
        top = max(1, top - 1)
        n = max(1, n * 3 // 4)
    rows = build()
print(n)
for t, vals in rows:
    if t == "a":
        print(t, len(vals), *vals)
    else:
        print(t, len(vals), *["k%s %s" % ("abcdefghijklmnopqrst"[j], v) for j, v in enumerate(vals)])
