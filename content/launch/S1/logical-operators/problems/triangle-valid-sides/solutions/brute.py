# Sort the 3 sides. Then only one check is needed: the 2 short sides together must beat the longest one.
import sys

data = sys.stdin.read().split()
sides = sorted(int(x) for x in data[:3])
if sides[0] + sides[1] > sides[2]:
    print("YES")
else:
    print("NO")
