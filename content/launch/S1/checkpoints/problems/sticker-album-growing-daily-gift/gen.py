import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

top = A[1]
need = rng.randint(1, top)
print(rng.choice([rng.randint(0, need), 0, need]), need)
