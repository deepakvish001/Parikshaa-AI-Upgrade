import sys


def main():
    data = sys.stdin.read().split()
    tubes = int(data[0])    # the number of tubes is already read
    each = int(data[1])    # the shuttles in one tube are already read
    loose = int(data[2])    # the loose shuttles are already read
    total = tubes * each + loose  # viz: s1
    print(f"Shuttles: {total}")  # viz: s2


main()
