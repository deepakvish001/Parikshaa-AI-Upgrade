import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

top, letters = A[1], A[2]
n = rng.randint(max(1, top // 2), top)
if A[0] >= 40:
    n = top
s = "".join(rng.choice("abcdefghij"[:letters]) for _ in range(n))
if A[0] == 43:
    part = s[:40]
    s = ((part + part[::-1]) * (top // 80 + 1))[:top]
a = rng.randint(1, 20)
b = rng.randint(1, 60)
if A[0] >= 50:
    s, a, b = "a" * top, 10000, 9999
print(s)
print(a, b)
