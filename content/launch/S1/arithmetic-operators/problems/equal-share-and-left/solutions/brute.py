# Hands out the toffees round by round: in each round every child gets 1 toffee, while the jar has enough for all.
import sys

data = sys.stdin.read().split()
s, k = int(data[0]), int(data[1])
share = 0
while s >= k:
    s -= k
    share += 1
print(share, s)
