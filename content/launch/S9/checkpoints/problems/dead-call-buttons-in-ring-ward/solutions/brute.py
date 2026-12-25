import sys


def main():
    n, low, s, length = map(int, sys.stdin.read().split())

    def dead(bed):
        return (bed - s) % n < length

    first = last = 0
    for bed in range(1, n + 1):
        if dead(bed):
            if not dead(n if bed == 1 else bed - 1):
                first = bed
            if not dead(1 if bed == n else bed + 1):
                last = bed
    print(first, last)


main()
