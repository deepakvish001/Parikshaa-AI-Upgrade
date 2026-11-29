import sys

data = sys.stdin.read().split()
n = int(data[0])
# "fixes" the wrong end of the loop: it now starts at 0, but it still stops before n.
# Adding 0 changes nothing, so the sum is still 1 + 2 + ... + (n - 1).
total = 0
for i in range(0, n):
    total += i
print(total)
