import sys
from fractions import Fraction


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    rows = [(-Fraction(int(data[1 + i]), int(data[1 + n + i])), int(data[1 + n + i]), i + 1) for i in range(n)]
    print(min(rows)[2])


main()
