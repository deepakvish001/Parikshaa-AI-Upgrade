import sys


def main():
    lines = sys.stdin.read().split("\n")
    n = int(lines[0])
    day = 0
    for i in range(1, n + 1):
        v = [int(x) for x in lines[i].split()]
        price, qty = v[1], v[2]
        total = price * (qty - qty // 10)
        text = str(qty) + "x" + str(price)
        if v[0] == 2:
            total += v[3]
            text += " gift"
        day += total
        print(text, "=", total)
    print(day)


main()
