import math
import sys


def main():
    lines = sys.stdin.read().split("\n")
    total = 0
    for k in range(1, int(lines[0]) + 1):
        part = lines[k].split()
        if part[0] == "N":
            amount = 12 * int(part[1])
        elif part[0] == "P":
            amount = int(part[1]) * int(part[2])
        elif part[0] == "M":
            amount = math.ceil(10 * float(part[1]))
        else:
            amount = {"A": 50, "B": 90, "C": 120}[part[1]]
        total += amount
        print(amount)
    print(total)


main()
