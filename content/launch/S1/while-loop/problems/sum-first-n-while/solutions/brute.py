# A different way: the pairing formula n * (n + 1) / 2 (pair 1 with n, 2 with n - 1, ...).
# Python integers never overflow, so this is a safe checker for the loop.
import sys

data = sys.stdin.read().split()
n = int(data[0])
print(n * (n + 1) // 2)
