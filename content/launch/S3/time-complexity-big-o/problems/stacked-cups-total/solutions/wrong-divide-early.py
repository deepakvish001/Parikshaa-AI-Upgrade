import sys

# Bug: divides n(n+1) by 6 before multiplying by n + 2. n(n+1) is not always a multiple of 6,
# so the integer division throws away a remainder: n = 4 gives 18 instead of 20.
n = int(sys.stdin.read().split()[0])
print(n * (n + 1) // 6 * (n + 2))
