# Tries every percentage from 100 down to 0 and keeps the first one that is not more than the real share.
# "p is not more than o / t * 100" is checked without decimals as p * t <= o * 100.
import sys

data = sys.stdin.read().split()
o, t = int(data[0]), int(data[1])
p = 100
while p * t > o * 100:
    p -= 1
print(p)
