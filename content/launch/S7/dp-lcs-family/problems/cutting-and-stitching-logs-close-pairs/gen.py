"""Args: seed n k d mode  (mode 0: two random logs, mode 1: b is a late, noisy a)
  or: seed mode n d, where mode is
      late    b is a moved later by exactly d places
      early   b is a moved earlier by exactly d places
      toofar  b is a moved by d + 1, just outside the rule
      one     both logs are one letter, so every entry can pair
      drift   the move between the logs swings between -d and d
"""
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

if isinstance(A[1], str):
    mode, n, d = A[1], A[2], A[3]
    AB = "abcdefghijklmnopqrstuvwxyz"
    a = "".join(rng.choice(AB) for _ in range(n))
    pad = lambda size: "".join(rng.choice(AB) for _ in range(size))
    if mode == "late":
        b = (pad(d) + a)[:n]
    elif mode == "early":
        b = a[d:] + pad(d)
    elif mode == "toofar":
        b = (pad(d + 1) + a)[:n]
    elif mode == "one":
        a = b = "q" * n
    else:
        out = []
        for i in range(n):
            move = abs((i // 25) % (4 * d) - 2 * d) - d
            out.append(a[min(n - 1, max(0, i + move))])
        b = "".join(out)
    print(a)
    print(b)
    print(d)
    sys.exit()

n, k, d, mode = A[1], A[2], A[3], A[4]
letters = "abcdefghijklmnopqrstuvwxyz"[:k]
a = "".join(rng.choice(letters) for _ in range(n))
if mode == 0:
    b = "".join(rng.choice(letters) for _ in range(n))
else:
    shift = rng.randint(1, max(1, d + 1))
    b = "".join(rng.choice(letters) for _ in range(shift))
    b = (b + "".join(c if rng.random() < 0.9 else rng.choice(letters) for c in a))[:n]
print(a)
print(b)
print(d)
