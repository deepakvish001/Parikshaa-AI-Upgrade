import sys

data = sys.stdin.read().split()
price, q = int(data[1]), int(data[2])
money = 0
refused = 0
for i in range(q):
    kind, x = data[3 + 2 * i], int(data[4 + 2 * i])
    if kind == "put":
        money = x
    elif x > 0:
        money += x
    else:
        refused += 1
    print(money, money // price, refused)
