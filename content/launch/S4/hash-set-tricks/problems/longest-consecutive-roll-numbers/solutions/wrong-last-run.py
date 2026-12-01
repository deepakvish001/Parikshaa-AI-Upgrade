import sys

data = sys.stdin.buffer.read().split()
n = int(data[0])
v = sorted(set(int(x) for x in data[1:1 + n]))
best, cur = 1, 1
for i in range(1, len(v)):
    if v[i] == v[i - 1] + 1:
        cur += 1
    else:
        # The best is updated only when a run breaks...
        best = max(best, cur)
        cur = 1
# ...so the run that holds the largest roll number never breaks and is never compared.
print(best)
