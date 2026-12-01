import sys


def main():
    data = sys.stdin.read().split()
    length, width = int(data[0]), int(data[1])   # viz: read
    area = length * width                        # viz: multiply
    print(area)                                  # viz: print


main()
