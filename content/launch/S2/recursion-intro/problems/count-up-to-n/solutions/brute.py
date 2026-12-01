import sys

# Brute force: a plain loop, no recursion. Used only to check the answers.
n = int(sys.stdin.read().split()[0])
print(" ".join(str(k) for k in range(1, n + 1)))
