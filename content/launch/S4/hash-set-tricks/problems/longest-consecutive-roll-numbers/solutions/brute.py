import sys

# Plainly correct and slow: for every roll number x in the list, count how many of
# x, x + 1, x + 2, ... appear in the list, searching the plain list each time.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
best = 0
for x in a:
    length = 0
    while x + length in a:
        length += 1
    best = max(best, length)
print(best)
