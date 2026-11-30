import sys


def main():
    data = sys.stdin.read().split()
    l, w = int(data[0]), int(data[1])   # viz: read
    area = l * w                        # viz: area
    perimeter = 2 * (l + w)             # viz: perimeter
    print(area, perimeter)              # viz: print


main()
