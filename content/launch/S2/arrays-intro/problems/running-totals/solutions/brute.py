import sys

# Brute force: for every day i, add up a[0] to a[i] again from scratch. Correct, but O(n^2).
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
r = []
for i in range(n):
    s = 0
    for j in range(i + 1):
        s += a[j]
    r.append(s)
print(" ".join(map(str, r)))
