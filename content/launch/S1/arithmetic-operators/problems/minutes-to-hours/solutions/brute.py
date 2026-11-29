# Takes away 60 minutes again and again, counting each full hour, like moving beads on an abacus.
import sys

t = int(sys.stdin.read().split()[0])
h = 0
while t >= 60:
    t -= 60
    h += 1
print(h, t)
