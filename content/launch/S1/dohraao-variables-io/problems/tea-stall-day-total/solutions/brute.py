# Counts the money the slow way, like Kishan with a pile of coins: one cup at a time,
# adding the price of each cup to the sales and to the cash box.
import sys

data = sys.stdin.read().split()
c, p, s = int(data[0]), int(data[1]), int(data[2])
sales = 0
box = s
for _ in range(c):
    sales += p
    box += p
print(str(sales) + " " + str(box))
