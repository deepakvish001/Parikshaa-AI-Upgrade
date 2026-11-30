import sys


def main():
    tokens = iter(sys.stdin.read().split())
    orders = 0
    bill = 0
    while True:                          # Python has no do-while: run the body first ...
        choice = int(next(tokens))       # viz: read
        price = 0
        if choice == 1:
            price = 10
        elif choice == 2:
            price = 15
        elif choice == 3:
            price = 20
        if price > 0:
            orders += 1
            bill += price                # viz: order
        if choice == 0:                  # ... and test at the end: stop once the 0 is read
            break
    print(orders, bill)                  # viz: print


main()
