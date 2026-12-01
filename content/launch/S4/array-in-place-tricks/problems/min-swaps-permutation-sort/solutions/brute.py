import sys

# Plainly correct: go through the positions in order. When position i does not hold token i + 1,
# find the passenger with token i + 1 further back in the queue and swap it into place. Each swap puts at
# least 1 passenger in its final place for good, and the count it gives is the minimum (n - cycles).
data = sys.stdin.read().split()
n = int(data[0])
p = [int(x) for x in data[1:1 + n]]
swaps = 0
for i in range(n):
    if p[i] != i + 1:
        j = p.index(i + 1, i + 1)
        p[i], p[j] = p[j], p[i]
        swaps += 1
print(swaps)
