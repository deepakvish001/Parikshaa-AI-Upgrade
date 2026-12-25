import sys
from itertools import product


def main():
    s, c, x = map(int, sys.stdin.read().split())
    total = 0
    if c < s:
        for likes in product(range(1, s + 1), repeat=c):
            taken = set()
            for seat in likes:
                while seat in taken:
                    seat += 1
                if seat > s:
                    break
                taken.add(seat)
            else:
                if x not in taken:
                    total += 1
    print(total % 1000000007)


main()
