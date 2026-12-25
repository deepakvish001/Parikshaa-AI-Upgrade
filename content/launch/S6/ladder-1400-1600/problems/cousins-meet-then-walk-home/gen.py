import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Args: seed r c p [kind]. p is the percent of stalls. kind: snake (one winding corridor, very long walks);
# corners (no stalls, the cousins in two top corners, the gate at the bottom, k=p); pocket (B walled in).
r, c, p = A[1], A[2], A[3]
kind = A[4] if len(A) > 4 else ""
if kind:
    g = [["."] * c for _ in range(r)]
    k = 1000
    if kind == "snake":
        for i in range(1, r, 2):
            g[i] = ["#"] * c
            g[i][c - 1 if i % 4 == 1 else 0] = "."
        g[0][0], g[0][c // 2], g[(r - 1) // 2 * 2][c // 2] = "A", "B", "G"
    elif kind == "corners":
        k = p
        g[0][0], g[0][c - 1], g[r - 1][c // 3] = "A", "B", "G"
    else:
        g[0][0], g[r // 2][c // 2], g[r - 1][c - 1] = "A", "B", "G"
        for x, y in ((r // 2 - 1, c // 2), (r // 2 + 1, c // 2), (r // 2, c // 2 - 1), (r // 2, c // 2 + 1)):
            g[x][y] = "#"
    print(r, c, k)
    for row in g:
        print("".join(row))
    sys.exit()
g = [["#" if rng.randint(1, 100) <= p else "." for _ in range(c)] for _ in range(r)]
for letter, cell in zip("ABG", rng.sample(range(r * c), 3)):
    g[cell // c][cell % c] = letter
print(r, c, rng.choice([1, 2, 2, 3, 3, 5, 10, 1000]))
for row in g:
    print("".join(row))
