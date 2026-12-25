import sys


def longest_loyalty(a):
    # Return (length, dish), or (0, 0) if no dish was ever taken.
    best, dish = 0, 0
    for j in range(15):
        run = 0
        for i, x in enumerate(a):
            if x >> j & 1:
                run += 1  # viz: day
                if run > best:
                    best, dish = run, j + 1
            else:
                run = 0
    return best, dish


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    print(*longest_loyalty([int(x) for x in data[1:1 + n]]))


main()
