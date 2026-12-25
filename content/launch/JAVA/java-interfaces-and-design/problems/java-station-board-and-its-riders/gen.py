import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
print(n, q)
if kind == "crowd":
    k = min(n // 2, q // 2)
    for i in range(1, k + 1):
        print(1, 2 * i)
    for i in range(q - k - 1):
        print(2 if i % 2 == 0 else 1, 2 * k - 2 * (i // 2 % 3))
    print(3, 7)
else:
    budget = 60000
    on = set()
    for i in range(q):
        op = rng.choice([1, 1, 1, 2, 3] if kind != "quit" else [1, 1, 2, 2, 3])
        if op == 3 and len(on) > budget:
            op = 2
        if op == 3:
            budget -= len(on)
            on = {r for r in on if r % 2 == 0}
            print(3, rng.randint(1, 9999))
        else:
            r = rng.randint(1, n)
            if kind == "odd":
                r = r - (r % 2 == 0) if n > 1 else 1
            if kind == "even":
                r = r + (r % 2) if r < n else max(1, n - (n % 2))
            if op == 1:
                on.add(r)
            else:
                on.discard(r)
            print(op, r)
