import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    budget, price = data[0], data[1:]
    low = min(price)
    length = budget // low
    spare = budget - length * low
    digits = []
    for _ in range(length):
        for d in range(9, 0, -1):
            if price[d - 1] - low <= spare:
                spare -= price[d - 1] - low
                digits.append(str(d))
                break
    print("".join(digits) or "0")


main()
