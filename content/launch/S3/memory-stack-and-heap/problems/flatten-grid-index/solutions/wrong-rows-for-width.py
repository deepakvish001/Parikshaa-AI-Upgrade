import sys

# Bug: jumps over (i - 1) rows of length r instead of c. Right only when the grid is square;
# on other grids it reads the wrong cell (or runs past the end of the list).
data = sys.stdin.read().split()
r, c = int(data[0]), int(data[1])
flat = data[2:2 + r * c]
pos = 2 + r * c
q = int(data[pos])
answers = []
for k in range(q):
    i, j = int(data[pos + 1 + 2 * k]), int(data[pos + 2 + 2 * k])
    answers.append(flat[(i - 1) * r + (j - 1)])
print("\n".join(answers))
