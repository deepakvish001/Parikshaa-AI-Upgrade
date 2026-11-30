import sys

# Brute force: no table at all. For every question, count the students of block k again
# by adding k rows of k students.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
out = []
for p in range(q):
    k = int(data[2 + p])
    total = 0
    for row in range(k):
        total += k
    out.append(str(total))
print("\n".join(out))
