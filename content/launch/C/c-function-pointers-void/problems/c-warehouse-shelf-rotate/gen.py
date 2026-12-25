import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
def name():
    return "".join(rng.choice("ab" if kind == "few" else "abcdefghij") for _ in range(rng.choice([1, 2, 11])))
big = 1000000000 if kind in ("big", "long") else 9
print(n, q)
print(*[rng.randint(-big, big) for _ in range(n)])
for _ in range(n):
    print(name(), rng.randint(-big, big))
for i in range(q):
    row = {"long": "C", "ints": "W", "crates": "C"}.get(kind, rng.choice("WC"))
    if kind == "long":
        print("C" if i % 2 else "W", 1, n, n - 1)
        continue
    l = rng.randint(1, n)
    r = n if kind == "tail" else rng.randint(l, n)
    k = rng.randint(0, 1000000000 if kind in ("big", "tail") else 2 * n)
    if kind == "full":
        k = (r - l + 1) * rng.randint(0, 3)
    print(row, l, r, k)
