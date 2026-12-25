import sys
import random

KEYS = []
LOCKS = []
STATE = [0, 0]


def ask(i, j):
    STATE[0] += 1
    if STATE[0] > STATE[1]:
        print("Too many questions")
        sys.exit(0)
    a, b = KEYS[i - 1], LOCKS[j - 1]
    return (a > b) - (a < b)


def match_keys(n, m):
    # TODO: your code here
    return [0] * n


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    KEYS.extend(int(x) for x in data[2:2 + n])
    LOCKS.extend(int(x) for x in data[2 + n:2 + n + m])
    STATE[1] = 3 * (n + m) * n.bit_length()
    print(*match_keys(n, m))


main()
