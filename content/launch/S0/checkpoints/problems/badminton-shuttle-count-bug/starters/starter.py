import sys


def main():
    data = sys.stdin.read().split()
    tubes = int(data[0])    # the number of tubes is already read
    each = int(data[1])    # the shuttles in one tube are already read
    loose = int(data[2])    # the loose shuttles are already read
    # this runs, but gives a Wrong Answer: find and fix the bug
    total = tubes + each + loose
    print(f"Shuttles: {total}")


main()
