"""Args: seed n k  (n beads of k colours)
  or: seed mode n, where mode is
      odd     one colour everywhere, with a few single beads of other colours
      mirror  a palindrome, sometimes with one bead changed
      blocks  long runs of two or three colours
      wave    two colours taking turns, with a few beads flipped
      split   two halves with different colours
"""
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

if isinstance(A[1], str):
    mode, n = A[1], A[2]
    if mode == "odd":
        s = ["a"] * n
        for c, at in zip("bcdefg", rng.sample(range(n), 6)):
            s[at] = c
    elif mode == "mirror":
        half = [rng.choice("abcd") for _ in range(n // 2)]
        s = half + ["z"] * (n % 2) + half[::-1]
        s[rng.randrange(n)] = "y"
    elif mode == "blocks":
        s = []
        while len(s) < n:
            s += [rng.choice("abc")] * rng.randint(50, 250)
        s = s[:n]
    elif mode == "wave":
        s = list(("ab" * n)[:n])
        for at in rng.sample(range(n), 8):
            s[at] = "a" if s[at] == "b" else "b"
    else:
        s = [rng.choice("ab") for _ in range(n // 3)] + [rng.choice("cd") for _ in range(n - n // 3)]
    print("".join(s))
    sys.exit()

n, k = A[1], A[2]
print("".join(rng.choice("abcdefghijklmnopqrstuvwxyz"[:k]) for _ in range(n)))
