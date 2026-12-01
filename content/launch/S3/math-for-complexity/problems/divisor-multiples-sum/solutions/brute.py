import sys

# Plainly correct: for every house j, test every i from 1 to j and add a[i] when i divides j.
# About n^2 / 2 steps, so it is only held to the small tests.
data = sys.stdin.read().split()
n = int(data[0])
a = [0] + [int(x) for x in data[1:1 + n]]
b = []
for j in range(1, n + 1):
    total = 0
    for i in range(1, j + 1):
        if j % i == 0:
            total += a[i]
    b.append(total)
print(" ".join(map(str, b)))
