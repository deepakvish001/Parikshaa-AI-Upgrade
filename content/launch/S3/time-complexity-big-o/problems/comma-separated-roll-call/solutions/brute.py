import sys

# Plainly correct: print puts the separator between the values only.
n = int(sys.stdin.read().split()[0])
print(*range(1, n + 1), sep=", ")
