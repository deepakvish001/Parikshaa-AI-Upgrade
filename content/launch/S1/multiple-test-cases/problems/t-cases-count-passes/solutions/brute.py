# Reads each class line by line and keeps all its marks in a list. Then it counts the other way round:
# it counts the students who FAILED (mark below p) and takes them away from n.
import sys

lines = sys.stdin.read().split("\n")
t = int(lines[0])
for c in range(t):
    n, p = (int(v) for v in lines[1 + 2 * c].split())
    marks = [int(v) for v in lines[2 + 2 * c].split()]
    failed = 0
    for m in marks:
        if m < p:
            failed = failed + 1
    print(n - failed)
