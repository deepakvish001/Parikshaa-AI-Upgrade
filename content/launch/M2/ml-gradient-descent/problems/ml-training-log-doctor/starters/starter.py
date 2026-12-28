import sys
import numpy as np


def diagnose(loss, window):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, window = int(data[at]), int(data[at + 1])
        at += 2
        name, number = diagnose(np.array(data[at:at + m], dtype=np.float64), window)
        at += m
        print(name, int(number))


main()
