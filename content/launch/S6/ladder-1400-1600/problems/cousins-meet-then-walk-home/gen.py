import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

r, c, p = A[1], A[2], A[3]
g = [["#" if rng.randint(1, 100) <= p else "." for _ in range(c)] for _ in range(r)]
for letter, cell in zip("ABG", rng.sample(range(r * c), 3)):
    g[cell // c][cell % c] = letter
print(r, c, rng.choice([1, 2, 2, 3, 3, 5, 10, 1000]))
for row in g:
    print("".join(row))
