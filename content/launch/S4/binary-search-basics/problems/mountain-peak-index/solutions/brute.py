import sys

# Plainly correct: the top is the highest marker. Walk all markers and keep the highest one.
data = sys.stdin.read().split()
n = int(data[0])
h = [int(x) for x in data[1:1 + n]]
best = 0
for i in range(1, n):
    if h[i] > h[best]:
        best = i
print(best + 1)
