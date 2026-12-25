import sys
import json
from decimal import Decimal, ROUND_HALF_UP


def receipt(text):
    # TODO: your code here
    return ""


def main():
    lines = sys.stdin.read().split("\n")
    for i in range(1, int(lines[0]) + 1):
        print(receipt(lines[i]))


main()
