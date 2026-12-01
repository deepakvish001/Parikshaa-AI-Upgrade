import sys

# Plainly correct: sort a copy of the numbers; the repeated value sits next to itself.
data = sys.stdin.read().split()
n = int(data[0])
b = sorted(int(x) for x in data[1:n + 2])
for i in range(n):
    if b[i] == b[i + 1]:
        print(b[i])
        break
