import sys
from bisect import bisect_left

MARKED = []
STATE = [0, 0]


def ask(l, r):
    STATE[0] += 1
    if STATE[0] > STATE[1]:
        print("Too many questions")
        sys.exit(0)
    at = bisect_left(MARKED, l)
    return at < len(MARKED) and MARKED[at] <= r


def find_marked(n, k):
    # TODO: your code here
    return []


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    MARKED.extend(int(x) for x in data[2:2 + k])
    level = (n // k).bit_length() - 1
    STATE[1] = k * (level + 3)
    print(*find_marked(n, k))


main()
