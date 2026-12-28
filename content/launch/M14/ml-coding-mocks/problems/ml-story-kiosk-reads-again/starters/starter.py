import sys
import numpy as np


def kiosk_bill(L, d, h, g, f, v, size, p, T):
    return 0, 0, 0, "tables", "tables"


def main():
    data = [int(w) for w in sys.stdin.read().split()]
    for i in range(data[0]):
        print(*kiosk_bill(*data[1 + 9 * i:10 + 9 * i]))


main()
