# No running counter: for every row it first counts, with a loop, how many pots sit on the steps above it.
import sys

n = int(sys.stdin.read().split()[0])
for i in range(1, n + 1):
    before = 0
    for r in range(1, i):
        before += r
    parts = []
    for j in range(1, i + 1):
        parts.append(str(before + j))
    print(" ".join(parts))
