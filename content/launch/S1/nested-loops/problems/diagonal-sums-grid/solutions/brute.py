# One loop over the rows only: in row i the main-diagonal tile is (i, i) and the other one is (i, n + 1 - i).
# Add both, then take the centre tile away once when n is odd, because both ropes counted it.
import sys

n = int(sys.stdin.read().split()[0])
total = 0
for i in range(1, n + 1):
    total += (i * i) % 10
    total += (i * (n + 1 - i)) % 10
if n % 2 == 1:
    c = (n + 1) // 2
    total -= (c * c) % 10
print(total)
