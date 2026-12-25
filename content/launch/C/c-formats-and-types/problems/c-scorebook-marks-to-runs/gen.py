import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
digits = "0123456789"
low = "abcdefghijklmnopqrstuvwxyz"
pools = {"mix": digits + low + "W.", "digits": digits, "letters": low, "wickets": "WWW.1", "dots": ".0", "score": "123abz", "two": "aW"}
if kind.startswith("exact"):
    k = int(kind[5:])
    s = ["1"] * k + [rng.choice(".0W") for _ in range(max(0, n - k))]
    rng.shuffle(s)
    print("".join(s))
else:
    print("".join(rng.choice(pools[kind]) for _ in range(n)))
