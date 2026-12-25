import sys


def fee(cls, months=3, percent=0, bus=400):
    tuition = 500 + 45 * cls
    return months * (tuition - tuition * percent // 100 + bus)


def main():
    lines = sys.stdin.read().split("\n")
    total = 0
    for k in range(1, int(lines[0]) + 1):
        boxes = [int(x) for x in lines[k].split()][1:]
        amount = fee(*boxes)
        total += amount
        print(amount)
    print(total)


main()
