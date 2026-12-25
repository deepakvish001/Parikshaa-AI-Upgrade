import sys
import random
from bisect import insort

S = []
STATE = [0, 0]


def ask(i, c):
    STATE[0] += 1
    if STATE[0] > STATE[1]:
        print("Too many questions")
        sys.exit(0)
    return c >= S[i - 1]


def cheapest_safes(m, k):
    # TODO: your code here
    return []


def main():
    data = sys.stdin.read().split()
    m, k = int(data[0]), int(data[1])
    S.extend(int(x) for x in data[2:2 + m])
    STATE[1] = m + 40000
    print(*cheapest_safes(m, k))


main()
