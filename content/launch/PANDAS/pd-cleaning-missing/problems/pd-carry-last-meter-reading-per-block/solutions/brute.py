import sys


data = sys.stdin.read().split()
at = 1
for _ in range(int(data[0])):
    n = int(data[at])
    at += 1
    last = {}
    out = []
    for _ in range(n):
        block, value = data[at], data[at + 1]
        at += 2
        if value != "-":
            last[block] = value
        out.append(last.get(block, "NaN"))
    print(n, *out)
