import sys


def main():
    data = sys.stdin.read().split()
    age, d, h = int(data[0]), int(data[1]), int(data[2])              # viz: read
    if age < 12:
        price = 100
    elif age >= 60:
        price = 120                                                    # viz: base
    else:
        price = 200 if d == 6 or d == 7 else 150
    if h >= 22:
        price = price - 30                                             # viz: late
    print(price)                                                       # viz: print


main()
