# Literal check: fill as many whole packets as possible, then see if the packets hold all the sugar.
import sys

data = sys.stdin.read().split()
a, k = int(data[0]), int(data[1])
packets = a // k
used = packets * k
if used == a:
    print("YES")
else:
    print("NO")
