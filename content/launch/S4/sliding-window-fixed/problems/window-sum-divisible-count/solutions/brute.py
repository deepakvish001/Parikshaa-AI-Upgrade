import sys

# Plainly correct: for every start day add up the k days of the window from scratch, take the remainder
# the way the statement defines it (Python's % is already in 0..m-1), and count the windows that match.
data = sys.stdin.read().split()
n, k, m, r = int(data[0]), int(data[1]), int(data[2]), int(data[3])
p = [int(x) for x in data[4:4 + n]]
count = 0
for start in range(n - k + 1):
    total = 0
    for j in range(start, start + k):
        total += p[j]
    if total % m == r:
        count += 1
print(count)
