import sys

data = sys.stdin.read().split()
n = int(data[0])
seg = [(int(data[1 + 2 * i]), int(data[2 + 2 * i])) for i in range(n)]
for i in range(n):
    li, ri = seg[i]
    print(sum(1 for j in range(n) if j != i and li <= seg[j][0] and seg[j][1] <= ri))
