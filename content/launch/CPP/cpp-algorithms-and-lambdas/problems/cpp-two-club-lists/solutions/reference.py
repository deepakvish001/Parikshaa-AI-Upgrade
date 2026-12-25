import sys
from collections import Counter


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    a = Counter(data[2:2 + n])
    b = Counter(data[2 + n:])
    for part in (a | b, a & b, a - b, (a - b) + (b - a)):
        print(sum(part.values()), sum(v * c for v, c in part.items()))


main()
