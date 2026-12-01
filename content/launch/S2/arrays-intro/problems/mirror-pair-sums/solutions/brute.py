import sys

# Brute force: first build the strip read backwards, then add the two strips box by box,
# and keep only the first (n + 1) // 2 sums (the rest repeat them from the other side).
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
backwards = []
pos = n - 1
while pos >= 0:
    backwards.append(a[pos])
    pos -= 1
sums = []
for i in range(n):
    sums.append(a[i] + backwards[i])
print(" ".join(str(s) for s in sums[:(n + 1) // 2]))
