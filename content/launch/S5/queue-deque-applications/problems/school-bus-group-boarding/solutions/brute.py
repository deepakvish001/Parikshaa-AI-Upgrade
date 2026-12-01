# The simplest idea: keep the line as a Python list and delete groups from its start (pop(0) shifts the list).
import sys

data = sys.stdin.read().split()
n, m = int(data[0]), int(data[1])
line = [int(x) for x in data[2:2 + n]]
out = []
for j in range(m):
    seats = int(data[2 + n + j])
    boarded = 0
    while line and line[0] <= seats:
        seats -= line[0]
        boarded += line.pop(0)
    out.append(str(boarded))
out.append(str(len(line)))
print("\n".join(out))
