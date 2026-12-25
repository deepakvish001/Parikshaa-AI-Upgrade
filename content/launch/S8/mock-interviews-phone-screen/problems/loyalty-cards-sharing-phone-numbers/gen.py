"""Args: seed n values mode
mode: mix (random ids from 1 to values), chain (one shuffled chain),
      star (every card has the number values), bridge (groups that are joined late),
      deep (a chain given in the order that builds the tallest tree).
"""
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, values, mode = A[1], A[2], A[3]
print(n)
if mode == "chain":
    links = [(i, i + 1) for i in range(1, n + 1)]
    rng.shuffle(links)
    for a, b in links:
        print(a, b)
elif mode == "star":
    for i in range(n):
        print(values, i + 1)
elif mode == "bridge":
    # many pairs first, and only then the cards that join the pairs together
    half = n // 2
    for i in range(half):
        print(4 * i + 1, 4 * i + 2)
    for i in range(n - half):
        print(4 * i + 2, 4 * i + 5)
elif mode == "deep":
    for i in range(1, n + 1):
        print(i + 1, i)
else:
    for _ in range(n):
        print(rng.randint(1, values), rng.randint(1, values))
