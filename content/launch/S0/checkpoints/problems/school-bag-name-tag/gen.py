import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

print(rng.randint(1, 12), rng.choice("ABCDEF"), rng.randint(1, 99))
