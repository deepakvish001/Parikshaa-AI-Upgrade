import sys

n = int(sys.stdin.read().split()[0])
d = n % 10
r = n / 10   # Python / gives a decimal
print(d, r)
