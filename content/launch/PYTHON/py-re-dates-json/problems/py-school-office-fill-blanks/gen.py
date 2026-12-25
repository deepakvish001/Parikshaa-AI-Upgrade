import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

k, n, size, kind = A[1], A[2], A[3], A[4]
pool = []
i = 0
while len(pool) < max(k, 6):
    w = "".join(chr(97 + (i // 26 ** p) % 26) for p in range(2 if i >= 26 else 1))
    pool.append(w)
    i += 1
names = rng.sample(pool, k) if k <= len(pool) else pool[:k]
print(k, n)
for name in names:
    v = rng.choice(["", "Ravi", "10 A", "{a}", "{b:x}", "x=y", "a:b", "{", "}", " pad "])
    if kind == "empty":
        v = ""
    print(f"{name}={v}")
for _ in range(n):
    s = ""
    for _ in range(rng.randint(0 if kind != "full" else size, size)):
        a = rng.choice(pool[:8] + names[:8])
        t = rng.choice(["{%s}" % a, "{%s}" % a, "{%s:}" % a, "{%s:sir}" % a, "{%s:a b=c:d}" % a, "{%s:{%s}}" % (a, a), "{}", "{A}", "{", "}", "{ %s}" % a, "{%s" % a, "Dear ", ", ", "-", "{{%s}}" % a])
        if kind == "nomiss":
            t = rng.choice(["{%s:ok}" % a, "text "])
        if len(s) + len(t) > 120:
            break
        s += t
    print(s)
