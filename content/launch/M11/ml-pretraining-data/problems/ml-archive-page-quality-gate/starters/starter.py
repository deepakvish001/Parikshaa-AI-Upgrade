import sys
import numpy as np


def page_verdict(lines):
    pass


def main():
    data = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(data[0])):
        m = int(data[at])
        print(page_verdict(data[at + 1:at + 1 + m]))
        at += 1 + m


main()
