import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, k = A[1], A[2]
pools = {"random": "23456789", "three": "234568", "four": "79", "high": "89", "same": rng.choice("23456789")}
print("".join(rng.choice(pools[kind]) for _ in range(k)))
