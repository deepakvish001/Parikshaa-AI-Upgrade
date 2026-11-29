import sys


def main():
    data = sys.stdin.read().split()
    name, cups = data[0], int(data[1])   # viz: read
    print("Order for: " + name)          # viz: order
    print("Cups: " + str(cups))          # viz: cups
    print("Thank you!")                  # viz: thanks


main()
