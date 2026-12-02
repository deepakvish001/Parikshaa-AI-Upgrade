import sys

# Plainly correct: XOR every pair i < j and add it up.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
total = 0
for i in range(n):
    for j in range(i + 1, n):
        total += a[i] ^ a[j]
print(total)
