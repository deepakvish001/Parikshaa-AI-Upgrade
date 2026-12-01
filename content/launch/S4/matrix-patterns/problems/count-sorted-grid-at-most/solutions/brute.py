import sys

# Plainly correct: for each budget, look at every cell of the chart and count the ones <= x.
data = sys.stdin.read().split()
n, m, q = int(data[0]), int(data[1]), int(data[2])
cells = [int(v) for v in data[3:3 + n * m]]
out = []
for k in range(q):
    x = int(data[3 + n * m + k])
    count = 0
    for v in cells:
        if v <= x:
            count += 1
    out.append(count)
print("\n".join(map(str, out)))
