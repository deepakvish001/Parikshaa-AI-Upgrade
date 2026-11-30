# A different, more literal way: sort the 3 sides, so only the 2 short sides need to beat the long one,
# and count how many different lengths there are with a set.
import sys

data = sys.stdin.read().split()
sides = sorted([int(data[0]), int(data[1]), int(data[2])])
if sides[0] + sides[1] <= sides[2]:
    print("INVALID")
else:
    different = len(set(sides))
    if different == 1:
        print("EQUILATERAL")
    elif different == 2:
        print("ISOSCELES")
    else:
        print("SCALENE")
