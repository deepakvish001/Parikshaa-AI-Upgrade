import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, k = A[1], A[2], A[3]
print(n, m)
# Args: seed n m k. k >= 1: each tile takes one of the first k letters. k = 0: chequered floor.
# k = -1: one background room holding many separate one-tile rooms of one colour.
# k = -2: one-row stripes, so every inner stripe ties on 2 neighbours.
# k = -3: long borders between two rooms against many short borders around another.
# k = -4: one snake-shaped room as long as the floor, and many small rooms in its bends.
if k < 0:
    if k == -1:
        g = [["b" if r % 2 == 1 and c % 2 == 1 else "a" for c in range(m)] for r in range(n)]
        g[0] = ["c"] * m
    elif k == -2:
        g = [["ab"[r % 2]] * m for r in range(n)]
    elif k == -3:
        g = [["a"] * m, ["b"] * m, ["c"] * m, ["d"] * m]
        for c in range(1, 8, 2):
            g[3][c] = "e"
    else:
        g = [["a"] * m if r % 2 == 0 else ["b"] * m for r in range(n)]
        for r in range(1, n, 2):
            g[r][m - 1 if r % 4 == 1 else 0] = "a"
    for row in g:
        print("".join(row))
    sys.exit()
if k == 0:
    for r in range(n):
        print("".join("ab"[(r + c) % 2] for c in range(m)))
else:
    letters = "abcdefghij"[:k]
    for r in range(n):
        print("".join(rng.choice(letters) for _ in range(m)))
