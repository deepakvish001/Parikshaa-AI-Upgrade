import sys

# Plainly correct: try every pair i < j.
data = sys.stdin.read().split()
n, x = int(data[0]), int(data[1])
a = [int(t) for t in data[2:2 + n]]
pairs = 0
for i in range(n):
    for j in range(i + 1, n):
        if a[i] ^ a[j] == x:
            pairs += 1
print(pairs)
