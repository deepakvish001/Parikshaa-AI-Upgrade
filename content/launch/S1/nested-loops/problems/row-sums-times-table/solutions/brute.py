# The shortcut: row i is i x 1 + i x 2 + ... + i x n = i x (1 + 2 + ... + n).
# One loop over the rows, no inner loop.
import sys

n = int(sys.stdin.read().split()[0])
s = n * (n + 1) // 2
print("\n".join(str(i * s) for i in range(1, n + 1)))
