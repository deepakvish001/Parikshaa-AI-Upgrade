# A different way: after c rounds, x is 2^(c+1) - 1 (1, 3, 7, 15, ...).
# Try c = 0, 1, 2, ... and stop at the first c whose x is already above n.
import sys

n = int(sys.stdin.read().split()[0])
c = 0
while 2 ** (c + 1) - 1 <= n:
    c = c + 1
print(2 ** (c + 1) - 1, c)
