# No i + j test: it finds the first digit of each row from the row number, then flips 1 and 0 at every step.
import sys

n = int(sys.stdin.read().split()[0])
for i in range(1, n + 1):
    if i % 2 == 1:
        d = 1
    else:
        d = 0
    parts = []
    for j in range(1, i + 1):
        parts.append(str(d))
        d = 1 - d
    print(" ".join(parts))
