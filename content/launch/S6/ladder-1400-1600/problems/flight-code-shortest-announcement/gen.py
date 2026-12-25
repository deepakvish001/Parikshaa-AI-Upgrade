import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, length, letters = A[1], A[2], A[3]
seen = set()
words = []
pool = "abcdefghijklmnopqrstuvwxyz"[:letters]
total = 0
tries = 0
while len(words) < n and tries < 20 * n:
    tries += 1
    w = "".join(rng.choice(pool) for _ in range(rng.randint(1, length)))
    if w not in seen and total + len(w) <= 200000:
        seen.add(w)
        words.append(w)
        total += len(w)
print(len(words))
print("\n".join(words))
