import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

letters = "abcdefghijklmnopqrstuvwxyz"
name = rng.choice(letters.upper()) + "".join(rng.choice(letters) for _ in range(rng.randint(0, 14)))
print(name, rng.randint(1, 50), rng.randint(0, 100))
