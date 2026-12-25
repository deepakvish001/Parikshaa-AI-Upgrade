"""Args: seed n m k  (two random orders from k letters)
  or: seed mode n m, where mode is
      apart   no letter in common, so the count is a huge binomial
      same    two equal orders, one garland
      inside  b can already be read from a
      runs    each order is one repeated letter or a few long runs
      swap    abab... against baba...
"""
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

if isinstance(A[1], str):
    mode, n, m = A[1], A[2], A[3]
    if mode == "apart":
        a = "".join(rng.choice("abc") for _ in range(n))
        b = "".join(rng.choice("xyz") for _ in range(m))
    elif mode == "same":
        a = b = "".join(rng.choice("ab") for _ in range(n))
    elif mode == "inside":
        a = "".join(rng.choice("abc") for _ in range(n))
        b = "".join(a[i] for i in sorted(rng.sample(range(n), m)))
    elif mode == "runs":
        a = "a" * n
        b = "a" * (m // 2) + "b" * (m - m // 2)
    else:
        a = ("ab" * n)[:n]
        b = ("ba" * m)[:m]
    print(a)
    print(b)
    sys.exit()

n, m, k = A[1], A[2], A[3]
for size in (n, m):
    print("".join(rng.choice("abcdefghijklmnopqrstuvwxyz"[:k]) for _ in range(size)))
