import sys

tokens = iter(sys.stdin.read().split())
orders = 0
bill = 0
choice = 0
while choice != 0:        # a while loop tests first: choice is still 0, so the body never runs
    choice = int(next(tokens))
    price = 0
    if choice == 1:
        price = 10
    elif choice == 2:
        price = 15
    elif choice == 3:
        price = 20
    if price > 0:
        orders += 1
        bill += price
print(orders, bill)
