import sys

# Plainly correct: for every start s from 1 to n - k + 1, add the k days again from scratch.
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
d = [int(x) for x in data[2:2 + n]]
out = []
for s in range(1, n - k + 2):
    out.append(sum(d[s - 1:s - 1 + k]))
print(" ".join(map(str, out)))
