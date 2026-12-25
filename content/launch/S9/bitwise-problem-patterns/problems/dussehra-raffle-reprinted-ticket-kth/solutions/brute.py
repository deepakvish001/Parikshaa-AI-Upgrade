import sys


def main():
    data = sys.stdin.read().split()
    for at in range(1, 4 * int(data[0]) + 1, 4):
        low, high, c, k = (int(v) for v in data[at:at + 4])
        printed = sorted(v ^ c for v in range(low, high + 1))
        print(printed[k - 1])


main()
