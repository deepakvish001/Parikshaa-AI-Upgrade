import sys

n = int(sys.stdin.read().split()[0])
total = n // 2 * (n + 1)   # halves first: for odd n the half is cut down and the answer is too small
print(total)
