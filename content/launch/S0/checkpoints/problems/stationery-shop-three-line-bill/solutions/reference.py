import sys


data = sys.stdin.read().split()
p = int(data[0])   # the price of one notebook is already read
q = int(data[1])   # the number of notebooks is already read
m = int(data[2])   # the money paid is already read  # viz: read

total = p * q  # viz: total
print("Cost:", q, "x", p, "=", total)  # viz: cost
print("Paid:", m)
print("Change:", m - total)  # viz: change
