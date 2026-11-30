# Works out the fee first (40 below the limit, 0 from the limit on), then looks up the label for that fee.
import sys

x = int(sys.stdin.read().split()[0])
fee = 40
for limit in [499]:
    if x >= limit:
        fee = 0
labels = {0: "FREE", 40: "FEE 40"}
print(labels[fee])
print(x + fee)
