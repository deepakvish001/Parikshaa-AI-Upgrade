# Finds coupon B's discount the literal way: the largest whole number of rupees d with d * 100 <= p * y.
# Then it lists both offers in the order A, B and keeps the first one with the lowest price.
import sys

data = sys.stdin.read().split()
p, x, y = int(data[0]), int(data[1]), int(data[2])
d = 0
while (d + 1) * 100 <= p * y:
    d += 1
offers = [("A", p - x), ("B", p - d)]
best = offers[0]
for offer in offers:
    if offer[1] < best[1]:
        best = offer
print(best[0])
print(best[1])
