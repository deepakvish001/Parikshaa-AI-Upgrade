import sys


def main():
    data = sys.stdin.read().split()
    c = int(data[1])
    good = [i + 1 for i, row in enumerate(data[2:]) if row.count("#") == c]
    print(len(good), good[0] if good else 0)


main()
