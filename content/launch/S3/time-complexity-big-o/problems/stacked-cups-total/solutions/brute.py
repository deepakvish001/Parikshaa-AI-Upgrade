import sys

# Plainly correct: build layer after layer. Layer k has 1 + 2 + ... + k cups.
n = int(sys.stdin.read().split()[0])
layer = 0
total = 0
for k in range(1, n + 1):
    layer += k
    total += layer
print(total)
