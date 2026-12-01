import sys

# Wrong: k counts from 1, but the code reads position k of the sorted keys (0-based),
# which is the (k + 1)-th nearest van; with k = n it even runs off the end.
data = sys.stdin.read().split()
n, k, x = int(data[0]), int(data[1]), int(data[2])
p = [int(v) for v in data[3:3 + n]]
keys = sorted((abs(p[i] - x), i) for i in range(n))
d, i = keys[k]
print(i + 1, sum(dd for dd, _ in keys[:k]))
