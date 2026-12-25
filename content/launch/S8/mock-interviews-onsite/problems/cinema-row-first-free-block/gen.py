import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# args: seed n q kind. kind: 0 random, 1 one free seat at the far end, 2 blocks freed one seat at a time,
# 3 releases that overlap free seats, 4 two free blocks around the split points, 5 exact and one-too-large asks.
n, q, kind = A[1], A[2], A[3]
print(n, q)
if kind >= 2:
    ops = ["B %d" % n]
    turn = 0
    while len(ops) < q:
        turn += 1
        if kind == 2:
            size = rng.randint(20, 60)
            s = rng.randint(1, n - size + 1)
            seats = list(range(s, s + size))
            rng.shuffle(seats)
            ops += ["L %d 1" % x for x in seats]
            ops += ["B %d" % size, "B 1"]
        elif kind == 3:
            size = rng.randint(10, 500)
            s = rng.randint(1, n - size + 1)
            ops += ["L %d %d" % (s, size)] * 2
            ops.append("L %d %d" % (s + size // 4, size // 2))
            ops += ["B %d" % (size + 1), "B %d" % size, "B 1"]
        elif kind == 4:
            mid = n * rng.choice([1, 2, 3, 4, 5, 6, 7]) // 8
            d = rng.randint(2, 200)
            later = rng.randint(mid + 2 * d, min(n - 2 * d, mid + n // 16))
            ops += ["L %d %d" % (mid - d + 1, 2 * d), "L %d %d" % (later, 2 * d)]
            ops += ["B %d" % (2 * d), "B %d" % (2 * d), "B 1"]
        else:
            size = rng.randint(2, 1000)
            s = rng.randint(1, n - size + 1)
            ops += ["L %d %d" % (s, size), "B %d" % (size + 1), "B %d" % size]
            ops += ["L %d %d" % (s, size), "B %d" % (size - 1), "B 1", "B 1"]
    print("\n".join(ops[:q]))
elif kind == 1:
    for i in range(q):
        if i % 2 == 0:
            print("B", n if i == 0 else 1)
        else:
            print("L", n, 1)
else:
    for i in range(q):
        if i == 0 or rng.random() < 0.6:
            print("B", rng.randint(1, max(1, n // (4 if n < 100 else 500))))
        else:
            k = rng.randint(1, max(1, n // (3 if n < 100 else 300)))
            print("L", rng.randint(1, n - k + 1), k)
