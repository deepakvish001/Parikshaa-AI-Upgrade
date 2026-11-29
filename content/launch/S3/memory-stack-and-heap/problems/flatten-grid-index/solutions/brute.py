import sys

# Plainly correct: keep the grid as a list of rows and read grid[i - 1][j - 1].
data = sys.stdin.read().split()
r, c = int(data[0]), int(data[1])
grid = [data[2 + row * c: 2 + (row + 1) * c] for row in range(r)]
pos = 2 + r * c
q = int(data[pos])
answers = []
for k in range(q):
    i, j = int(data[pos + 1 + 2 * k]), int(data[pos + 2 + 2 * k])
    answers.append(grid[i - 1][j - 1])
print("\n".join(answers))
