import sys

# Plainly correct, O(n^2), no set: an id counts when no earlier position holds the same id.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(t) for t in data[1:1 + n]]
count = 0
for i in range(n):
    if all(a[j] != a[i] for j in range(i)):
        count += 1
print(count)
