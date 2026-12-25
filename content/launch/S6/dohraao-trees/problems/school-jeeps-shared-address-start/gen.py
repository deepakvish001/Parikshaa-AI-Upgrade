import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Args: seed n k longest letters. Letters below 1 pick a shape for the anti group:
#    0  every code is the same word of length `longest`
#   -1  codes are runs of "a" (each the start of another), lengths 1..longest
#   -2  a few very long codes that share all but the last letters (longest = their length)
#   -3  groups of exactly k equal starts, plus one stray code that sorts first
n, k, longest, letters = A[1], A[2], A[3], A[4]
if letters < 1:
    if letters == 0:
        codes = ["a" * longest] * n
    elif letters == -1:
        codes = ["a" * rng.randint(1, longest) for _ in range(n)]
    elif letters == -2:
        codes = ["a" * (longest - 3) + "".join(rng.choice("ab") for _ in range(3)) for _ in range(n)]
    else:
        codes = ["a"]
        for g in range((n - 1) // k):
            name = "b" + "".join(chr(ord("a") + g // 26 ** p % 26) for p in (2, 1, 0))
            codes += [name + "zzz"] * k
        rng.shuffle(codes)
    print(len(codes), k)
    print("\n".join(codes))
    sys.exit(0)
codes = []
left = 100000
for i in range(n):
    size = rng.randint(1, max(1, min(longest, left - (n - i - 1))))
    left -= size
    codes.append("".join(rng.choice("abcdefghijklmnopqrstuvwxyz"[:letters]) for _ in range(size)))
print(n, k)
print("\n".join(codes))
