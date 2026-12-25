import sys
from collections import deque

EDGES = set()
STATE = [0, 0]


def ask(a, b):
    STATE[0] += 1
    if STATE[0] > STATE[1]:
        print("Too many questions")
        sys.exit(0)
    return a * 100000 + b in EDGES


def find_kingpin(n):
    # TODO: your code here
    return -1


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    for i in range(m):
        EDGES.add(int(data[2 + 2 * i]) * 100000 + int(data[3 + 2 * i]))
    STATE[1] = 3 * (n - 1) - (n.bit_length() - 1)
    print(find_kingpin(n))


main()
