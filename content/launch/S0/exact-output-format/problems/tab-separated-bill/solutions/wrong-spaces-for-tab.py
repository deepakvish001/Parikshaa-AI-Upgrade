import sys

data = sys.stdin.read().split()
item, qty, price = data[0], int(data[1]), int(data[2])
print("Item    Qty    Price")                          # 4 spaces look like a tab on screen, but they are not
print(item + "    " + str(qty) + "    " + str(price))
