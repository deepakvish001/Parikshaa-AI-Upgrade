import sys

# Mistake: keeps only the most recent loss index and prints it, so it gives the LAST loss of each
# window instead of the first one.
data = sys.stdin.buffer.read().split()
n, k = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
last = -1
out = []
for i in range(n):
    if a[i] < 0:
        last = i
    if i >= k - 1:
        out.append(a[last] if last >= i - k + 1 else 0)
print(" ".join(map(str, out)))
