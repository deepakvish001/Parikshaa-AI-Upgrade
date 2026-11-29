# Works out the amount to pay directly: the buyer pays (100 - d) percent of the bill,
# and the shop keeps the part that the rounded-down discount gave up, so the pay is rounded UP.
import sys

data = sys.stdin.read().split()
p, q, d = int(data[0]), int(data[1]), int(data[2])
paise_part = p * q * (100 - d)        # the pay, times 100
pay = -(-paise_part // 100)           # divide by 100 and round up
print(pay)
