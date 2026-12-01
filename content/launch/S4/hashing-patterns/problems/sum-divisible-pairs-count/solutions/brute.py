import sys

# Plainly correct: try every pair i < j and test the sum directly.
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
s = [int(x) for x in data[2:2 + n]]
pairs = 0
for i in range(n):
    for j in range(i + 1, n):
        if (s[i] + s[j]) % k == 0:
            pairs += 1
print(pairs)
