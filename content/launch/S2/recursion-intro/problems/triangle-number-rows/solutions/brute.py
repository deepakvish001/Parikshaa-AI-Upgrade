import sys

# Brute force: for every k, add 1 + 2 + ... + k again with a loop.
n = int(sys.stdin.read().split()[0])
values = []
for k in range(1, n + 1):
    s = 0
    for i in range(1, k + 1):
        s += i
    values.append(str(s))
print(" ".join(values))
