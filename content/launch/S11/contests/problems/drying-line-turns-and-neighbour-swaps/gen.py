import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, size = A[1], A[2]
n = 10**8
q = 8000
if kind in ("any", "turns", "swaps", "tiny"):
    n = rng.randint(1, size)
    if kind == "tiny":
        n = rng.randint(1, 4)
    q = rng.randint(2, 25)
elif kind == "few":
    q = rng.randint(100, 400)
elif kind == "odd":
    n = 10**8 - 1
elif kind == "max":
    print("100000000 3")
    print("3 1 100000000")
    print("1 1 100000000")
    print("3 2 100000000")
    sys.exit()
def stretch(t):
    if kind in ("big", "cuts", "odd", "few"):
        l = rng.randint(1, n // 3) if kind != "cuts" else rng.randint(1, n)
        r = rng.randint(2 * (n // 3), n) if kind != "cuts" else rng.randint(1, n)
    else:
        l, r = rng.randint(1, n), rng.randint(1, n)
    l, r = min(l, r), max(l, r)
    if kind == "full":
        l, r = rng.randint(1, 3), n - rng.randint(0, 2)
    if t == 2 and (r - l) % 2 == 0:
        if r > l:
            r -= 1
        elif r < n:
            r += 1
        elif l > 1:
            l -= 1
        else:
            return None
    return l, r
acts = []
for k in range(q):
    t = rng.choice([1, 2, 3])
    if kind == "turns":
        t = rng.choice([1, 1, 3])
    if kind == "swaps":
        t = rng.choice([2, 2, 3])
    if kind in ("big", "full"):
        t = 3 if k % 5 == 4 else 1 + k % 2
    if k == q - 1:
        t = 3
    s = stretch(t)
    if s is None:
        t, s = 3, (1, n)
    acts.append((t, s[0], s[1]))
print(n, q)
for a in acts:
    print(*a)
