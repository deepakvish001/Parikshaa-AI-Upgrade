# The literal way: try every ordered pair (i, j) on the full n x n grid
# and keep only the ones with i < j. Twice the work, same order of lines.
import sys

n = int(sys.stdin.read().split()[0])
out = []
for i in range(1, n + 1):
    for j in range(1, n + 1):
        if i < j:
            out.append(str(i) + " " + str(j))
if out:
    sys.stdout.write("\n".join(out) + "\n")
