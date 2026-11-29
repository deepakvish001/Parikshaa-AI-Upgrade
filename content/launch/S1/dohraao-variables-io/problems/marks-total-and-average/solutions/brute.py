# No floating point at all. The average in hundredths is total * 100 / 5 = total * 20, a whole number,
# so we write it by hand: the part before the point, a dot, and the last 2 digits.
import sys

data = sys.stdin.read().split()
total = 0
for x in data[:5]:
    total += int(x)
hundredths = total * 20
print(total)
print(str(hundredths // 100) + "." + str(hundredths % 100).zfill(2))
