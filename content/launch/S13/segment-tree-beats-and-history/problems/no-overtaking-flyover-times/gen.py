import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, V, kind = A[1], A[2], A[3], A[4]
print(n, q)
digits = {"zero": "0", "one": "1", "rare": "000000009"}.get(kind, "0123456789")
print("".join(rng.choice(digits) for _ in range(n)))
for i in range(q):
    a, b = sorted((rng.randint(1, n), rng.randint(1, n)))
    if kind == "wide":
        a, b = rng.randint(1, max(1, n // 50)), rng.randint(n - n // 50, n)
    if i == q - 1:
        print(3, a, b)
    elif kind == "comb":        # many short delays, then one long pass
        if i % 40 < 36:
            print(2, a, min(n, a + rng.randint(0, 3)), rng.randint(1, V))
        else:
            print(3 if i % 40 == 39 else 1, rng.randint(1, max(1, n // 50)), n)
    elif kind == "calm":        # passes that change nothing
        if i % 50 == 7:
            print(2, a, n, 1)
        else:
            print(3 if i % 10 == 9 else 1, 1 + i % 3, n - i % 5)
    else:
        roll = rng.random()
        if roll < 0.4:
            print(1, a, b)
        elif roll < 0.8:
            print(2, a, b, rng.randint(1, V))
        else:
            print(3, a, b)
