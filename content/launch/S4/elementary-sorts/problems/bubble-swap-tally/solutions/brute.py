import sys

# Plainly correct: bubble sort written out literally, n - 1 full passes over every neighbour pair, no early stop.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
swaps = 0
for _ in range(n - 1):
    for j in range(n - 1):
        if a[j] > a[j + 1]:
            a[j], a[j + 1] = a[j + 1], a[j]
            swaps += 1
print(swaps)
