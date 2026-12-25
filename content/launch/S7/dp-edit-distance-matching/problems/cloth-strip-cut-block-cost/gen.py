import random
import sys

# Args: seed kind size. kind: small, big (random), lop (one strip is tiny), seam (one long run to
# cut or stitch), swap (dyeing is dear, so a cut and a stitch meet), freeopen (o = 0), flat (e = 0).
A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, hi = A[1], A[2]
letters = "abc"
n = hi if kind == "big" else rng.randint(1, hi)
m = hi if kind == "big" else rng.randint(1, hi)
if kind in ("lop", "seam", "swap", "freeopen", "flat"):
    if kind == "lop":
        n, m = (hi, rng.randint(1, 3)) if A[0] % 2 else (rng.randint(1, 3), hi)
    else:
        n, m = hi, hi
    a = "".join(rng.choice(letters) for _ in range(n))
    b = "".join(rng.choice(letters) for _ in range(m))
    if kind == "seam":
        keep = "".join(rng.choice(letters) for _ in range(hi // 2))
        a = keep[: hi // 4] + "z" * (hi // 2) + keep[hi // 4 :]
        b = keep
        if A[0] % 2:
            a, b = b, a
    print(a)
    print(b)
    if kind == "swap":
        print(10**6, rng.randint(1, 100), rng.randint(1, 100))
    elif kind == "freeopen":
        print(1000, 0, rng.randint(300, 700))
    elif kind == "flat":
        print(1000, rng.randint(300, 900), 0)
    else:
        print(10**6, 500000, 10)
    sys.exit()
print("".join(rng.choice(letters) for _ in range(n)))
print("".join(rng.choice(letters) for _ in range(m)))
if kind == "big":
    print(rng.randint(10**5, 10**6), rng.randint(10**5, 10**6), rng.randint(10**5, 10**6))
else:
    print(rng.randint(0, 12), rng.randint(0, 12), rng.randint(0, 5))
