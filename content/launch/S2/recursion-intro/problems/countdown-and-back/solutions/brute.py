import sys

# Brute force: two plain loops, no recursion. Used only to check the answers.
n = int(sys.stdin.read().split()[0])
down = [str(k) for k in range(n, 0, -1)]
up = [str(k) for k in range(1, n + 1)]
print(" ".join(down + up))
