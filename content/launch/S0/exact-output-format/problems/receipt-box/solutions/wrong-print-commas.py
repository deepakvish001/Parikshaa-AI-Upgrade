import sys

data = sys.stdin.read().split()
item, p = data[0], int(data[1])
print("+----------------+")
print("| Chai Stall     |")
print("+----------------+")
print("Item:\t" + item)
print("Total:\tRs.", p, "/-")   # print adds a space before /-: Rs. 20 /-
print("\"Thank you, visit again!\"")
