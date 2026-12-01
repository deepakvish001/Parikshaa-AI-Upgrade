import sys

# Plainly correct, O(n * m): rotate the whole list once per run, by k mod n places,
# with list slicing. No running total, so it checks the reference from a different side.
data = sys.stdin.read().split()
n, m = int(data[0]), int(data[1])
line = data[2:2 + n]
for i in range(m):
    k = int(data[2 + n + i])
    r = k % n
    line = line[r:] + line[:r]
print(" ".join(line))
