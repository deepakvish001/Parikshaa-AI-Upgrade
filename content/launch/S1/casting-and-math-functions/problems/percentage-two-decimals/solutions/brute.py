# Works out the percentage in hundredths with whole numbers only, rounding to the nearest hundredth,
# then writes the 2 decimals by hand. No floating point at all.
import sys

data = sys.stdin.read().split()
o, t = int(data[0]), int(data[1])
hundredths = (o * 10000 * 2 + t) // (2 * t)
print(f"{hundredths // 100}.{hundredths % 100:02d}")
