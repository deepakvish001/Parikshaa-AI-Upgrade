import sys
from datetime import datetime


def slip(admit, leave):
    # TODO: your code here
    return ""


def main():
    lines = sys.stdin.read().split("\n")
    for i in range(1, int(lines[0]) + 1):
        d1, t1, d2, t2 = lines[i].split()
        print(slip(d1 + " " + t1, d2 + " " + t2))


main()
