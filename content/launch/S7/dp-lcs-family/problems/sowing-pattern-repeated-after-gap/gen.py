"""Args: seed n k g  (n weeks of k letters, gap g)
  or: seed mode n g, where mode is
      flat    one letter only, the answer is n - g
      double  a word written twice, gap equal to its length
      short   a word written twice, gap one more than its length
      apart   the two halves share no letter
      period  a short word repeated, gap just past a whole number of words
"""
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

if isinstance(A[1], str):
    mode, n, g = A[1], A[2], A[3]
    az = "abcdefghijklmnopqrstuvwxyz"
    if mode == "flat":
        s = "m" * n
    elif mode in ("double", "short"):
        half = "".join(rng.choice(az) for _ in range(n // 2))
        s = half + half
    elif mode == "apart":
        s = "".join(rng.choice("abc") for _ in range(n // 2)) + "".join(rng.choice("xyz") for _ in range(n - n // 2))
    else:
        word = "".join(rng.sample(az, 7))
        s = (word * n)[:n]
    print(s)
    print(g)
    sys.exit()

n, k, g = A[1], A[2], A[3]
print("".join(rng.choice("abcdefghijklmnopqrstuvwxyz"[:k]) for _ in range(n)))
print(g)
