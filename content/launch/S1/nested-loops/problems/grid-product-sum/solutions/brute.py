# The shortcut: row i holds i x (1 + 2 + ... + m), so the total is
# (1 + 2 + ... + n) x (1 + 2 + ... + m). No loop at all.
import sys

n, m = (int(x) for x in sys.stdin.read().split()[:2])
print((n * (n + 1) // 2) * (m * (m + 1) // 2))
