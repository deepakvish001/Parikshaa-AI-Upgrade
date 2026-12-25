import sys


def main():
    data = sys.stdin.read().split()
    for q in range(int(data[0])):
        x = int(data[2 + 2 * q]) - 1
        print(1 if x == 0 else 1 + (x & -x).bit_length())


main()
