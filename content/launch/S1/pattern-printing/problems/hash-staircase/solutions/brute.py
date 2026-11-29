# Looks at every cell of a full n x n box: column c gets "#" when c <= i, else a space.
# Then it cuts off the spaces on the right of each row before printing it.
import sys

n = int(sys.stdin.read().split()[0])
for i in range(1, n + 1):
    line = ""
    for c in range(1, n + 1):
        line += "#" if c <= i else " "
    print(line.rstrip())
