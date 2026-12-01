# The simplest idea: for every start, walk k diyas round the circle and keep the brightest. O(n * k).
import sys

data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
b = [int(v) for v in data[2:2 + n]]
out = []
for s in range(n):
    out.append(max(b[(s + j) % n] for j in range(k)))
print(" ".join(map(str, out)))
