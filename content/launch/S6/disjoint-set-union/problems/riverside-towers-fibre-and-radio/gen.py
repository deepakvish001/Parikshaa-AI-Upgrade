import random
import sys

# Other kinds: "leftward" lays fibre from right to left and then crosses it again and again.
# "radio" links neighbours before fibre. "holes" leaves gaps and asks single towers.
# "radiochain" builds one long radio path.
A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
if kind in ("leftward", "radio", "holes", "radiochain"):
    out = []
    if kind == "leftward":
        # fibre creeps towards tower 1, then each order starts there and crosses it all
        k = q // 2
        out = [(1, n - i - 1, n - i) for i in range(k)]
        out += [(1, n - k, n)] * (q - k)
    elif kind == "radio":
        # radio joins towers first, fibre still has to be laid between them
        out = [(2, i, i + 1) for i in range(1, min(n, q // 2))]
        while len(out) < q:
            a = rng.randint(1, n - 1)
            out.append((1, a, min(n, a + rng.randint(1, 50))))
    elif kind == "holes":
        # every third gap first, then long stretches over the holes and single towers
        out = [(1, i, i + 1) for i in range(1, n, 3)][: q // 2]
        while len(out) < q:
            a = rng.randint(1, n)
            out.append((1, a, rng.choice([a, min(n, a + rng.randint(0, 200))])))
    else:
        # radio links build a long path for a plain find, then fibre uses its far end
        top = min(n, q // 2)
        out = [(2, i, i + 1) for i in range(1, top)]
        out += [(2, 1, 2)] * (q - len(out))
    print(n, len(out))
    for e in out:
        print(*e)
    sys.exit()

print(n, q)
for i in range(q):
    if kind == "long":
        print(1, 1, n)
        continue
    t = rng.choice([1, 2])
    a, b = rng.randint(1, n), rng.randint(1, n)
    if t == 1:
        if kind == "short":
            b = min(n, a + rng.randint(0, 3))
        a, b = min(a, b), max(a, b)
    print(t, a, b)
