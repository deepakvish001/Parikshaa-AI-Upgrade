# Args: seed n m k  (random orders over the first k letters)
#   or: seed mode n m  with mode "same" (equal orders), "apart" (no shared letter, so many ties),
#       "turned" (second order is the first one rotated), "swapped" (ab blocks against ba blocks),
#       "lonely" (one patch against a long order)
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

if isinstance(A[1], str):
    mode, n, m = A[1], A[2], A[3]
    az = "abcdefghijklmnopqrstuvwxyz"
    if mode == "same":
        a = "".join(rng.choice(az) for _ in range(n))
        b = a[:m]
    elif mode == "apart":
        a = "".join(rng.choice(az[13:]) for _ in range(n))
        b = "".join(rng.choice(az[:13]) for _ in range(m))
    elif mode == "turned":
        a = "".join(rng.choice(az[:5]) for _ in range(n))
        cut = rng.randint(n // 5, n // 3)
        b = (a[cut:] + a[:cut])[:m]
    elif mode == "swapped":
        a = ("zy" * n)[:n]
        b = ("yz" * m)[:m]
    else:
        a = "m"
        b = "".join(rng.choice(az) for _ in range(m))
    print(a)
    print(b)
    sys.exit()

n, m, k = A[1], A[2], A[3]
for size in (n, m):
    print("".join(rng.choice("abcdefghijklmnopqrstuvwxyz"[:k]) for _ in range(size)))
