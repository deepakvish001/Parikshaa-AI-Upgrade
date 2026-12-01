import sys

# Plainly correct: look at every pair i < j and count it when the numbers are equal.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
pairs = 0
for i in range(n):
    for j in range(i + 1, n):
        if a[i] == a[j]:
            pairs += 1
print(pairs)
