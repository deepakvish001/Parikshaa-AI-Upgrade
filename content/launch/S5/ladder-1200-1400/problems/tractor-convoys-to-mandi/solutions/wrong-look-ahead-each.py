import sys

# Slow: sorts from the front, and for every tractor looks at ALL tractors ahead of it to find
# the latest arrival among them (it cannot arrive before that). Correct, but O(n^2): with
# 30000 tractors that is 450 million fraction comparisons.
data = sys.stdin.buffer.read().split()
n, D = int(data[0]), int(data[1])
tr = sorted(((int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(n)), reverse=True)
real = []
for i in range(n):
    bd, bv = D - tr[i][0], tr[i][1]
    for j in range(i):
        d, v = D - tr[j][0], tr[j][1]
        if d * bv > bd * v:
            bd, bv = d, v
    real.append((bd, bv))
sizes = []
for i in range(n):
    if i > 0 and real[i][0] * real[i - 1][1] == real[i - 1][0] * real[i][1]:
        sizes[-1] += 1
    else:
        sizes.append(1)
print(len(sizes))
print(" ".join(map(str, sizes)))
