import sys

# Brute force: for every roll number from 1 to n, count it over the whole list.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
repeated = missing = 0
for v in range(1, n + 1):
    c = a.count(v)
    if c == 2:
        repeated = v
    if c == 0:
        missing = v
print(repeated, missing)
