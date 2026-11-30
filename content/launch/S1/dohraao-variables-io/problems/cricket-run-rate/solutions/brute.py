# Whole numbers only. The overs come from subtracting the full overs' balls, and the run rate is worked out
# in hundredths and rounded to the nearest with "+ bl" over "2 * bl", then written by hand.
import sys

data = sys.stdin.read().split()
r, bl = int(data[0]), int(data[1])
overs = bl // 6
extra = bl - overs * 6
hundredths = (r * 600 * 2 + bl) // (2 * bl)
print(str(overs) + "." + str(extra))
print(str(hundredths // 100) + "." + str(hundredths % 100).rjust(2, "0"))
