# Builds the full, exact factorial with Python's big integers and takes % only once,
# at the very end. Correct, but the number gets huge, so it is only used on small n.
import sys

n = int(sys.stdin.read().split()[0])
full = 1
i = 2
while i <= n:
    full = full * i
    i += 1
print(full % 1000000007)
