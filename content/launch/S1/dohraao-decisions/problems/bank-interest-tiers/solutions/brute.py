# Checks each band with both of its ends written out, in the order the bank lists them,
# and works out the interest in paise first, then drops the part below 1 rupee.
import sys

data = sys.stdin.read().split()
p = int(data[0])
rate = 0
if 1 <= p and p < 100000:
    rate = 3
if 100000 <= p and p < 1000000:
    rate = 4
if 1000000 <= p:
    rate = 5
paise = p * 100 * rate // 100      # interest in paise (1 rupee = 100 paise)
rupees = paise // 100
print(rupees)
