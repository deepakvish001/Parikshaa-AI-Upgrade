# Reads every number into a list, cuts the list at the sentinel, and lets min(), max()
# and sum() do the work. Exact fractions decide the rounding, so it checks the float in the reference.
import sys
from fractions import Fraction

nums = [int(t) for t in sys.stdin.read().split()]
trips = nums[:nums.index(1000001)]
avg = Fraction(sum(trips), len(trips))
sign = "-" if avg < 0 else ""
hundredths = (abs(avg) * 100 + Fraction(1, 2)).__floor__()   # round to the nearest hundredth (never a tie here)
print(f"{min(trips)} {max(trips)} {sign}{hundredths // 100}.{hundredths % 100:02d}")
