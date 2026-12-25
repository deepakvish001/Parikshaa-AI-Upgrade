"""Args: seed n m k maxcost [end]  (random s and t; with end, t is aaa...z)
  or: seed mode n m, where mode is
      repeat  t repeats a few letters, one stall may serve only one of them
      tie     every cost is equal, so many stretches tie
      none    the last item of t is sold nowhere
      whole   the only stretch is almost the whole row, at the largest rent
      detour  the shortest stretch is dear, a longer one is cheap
"""
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

if isinstance(A[1], str):
    mode, n, m = A[1], A[2], A[3]
    cost = [rng.randint(1, 10**4) for _ in range(n)]
    if mode == "repeat":
        s = [rng.choice("aaab") for _ in range(n)]
        t = [rng.choice("aab") for _ in range(m)]
    elif mode == "tie":
        s = list(("abcab" * n)[:n])
        t = list(("abc" * m)[:m])
        cost = [7] * n
    elif mode == "none":
        s = [rng.choice("abc") for _ in range(n)]
        t = [rng.choice("abc") for _ in range(m - 1)] + ["d"]
    elif mode == "whole":
        t = [rng.choice("abc") for _ in range(m)]
        s = ["z"] * n
        for i, c in enumerate(t):
            s[i * (n - 1) // (m - 1)] = c
        cost = [10**4] * n
    else:
        t = [rng.choice("abcde") for _ in range(m)]
        s = [rng.choice("xyz") for _ in range(n)]
        s[100:100 + m] = t
        cost[100:100 + m] = [10**4] * m
        at = n // 2
        for c in t:
            s[at] = c
            cost[at] = 1
            at += 3
        for i in range(n // 2, at):
            cost[i] = 1
    print("".join(s))
    print("".join(t))
    print(*cost)
    sys.exit()

n, m, k, hi = A[1], A[2], A[3], A[4]
letters = "abcdefghijklmnopqrstuvwxyz"[:k]
print("".join(rng.choice(letters) for _ in range(n)))
if len(A) > 5:
    print("a" * (m - 1) + "z")
else:
    print("".join(rng.choice(letters) for _ in range(m)))
print(*[rng.randint(1, hi) for _ in range(n)])
