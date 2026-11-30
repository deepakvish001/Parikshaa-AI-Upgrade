# Works only with whole numbers. The average in hundredths is total * 100 / 3.
# Rounding that to the nearest whole number is (2 * total * 100 + 3) // 6
# (add half of 3, then cut). Then split it into the part before and after the point.
import sys

data = sys.stdin.read().split()
total = int(data[0]) + int(data[1]) + int(data[2])
hundredths = (2 * total * 100 + 3) // 6
print(str(hundredths // 100) + "." + str(hundredths % 100).zfill(2))
