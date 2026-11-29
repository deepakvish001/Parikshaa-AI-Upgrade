# Finds the cut discount by counting how many full 100s fit into p * q * d, one 100 at a time.
import sys

data = sys.stdin.read().split()
p, q, d = int(data[0]), int(data[1]), int(data[2])
total = p * q
left = total * d
discount = 0
while left >= 100:
    left -= 100
    discount += 1
print(total - discount)
