# Climbs up instead of halving down: finds the biggest power of 2 that is still <= n,
# counting the doublings. That count is the number of halvings from n down to 1.
import sys

n = int(sys.stdin.read().split()[0])
power = 1
k = 0
while power * 2 <= n:
    power = power * 2
    k += 1
print(k)
