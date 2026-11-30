import sys

# Plainly correct: really remove each box, renumber the rest from 1, and add up both sides.
data = sys.stdin.read().split()
n = int(data[0])
w = [int(x) for x in data[1:1 + n]]
count = 0
for i in range(n):
    rest = w[:i] + w[i + 1:]
    if sum(rest[0::2]) == sum(rest[1::2]):
        count += 1
print(count)
