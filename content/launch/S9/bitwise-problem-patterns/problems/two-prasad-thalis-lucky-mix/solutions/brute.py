import sys


def main():
    data = sys.stdin.read().split()
    for at in range(1, 3 * int(data[0]) + 1, 3):
        a, b, k = (int(v) for v in data[at:at + 3])
        extra = 0
        while not any((a + p) ^ (b + extra - p) == k for p in range(extra + 1)):
            extra += 1
        print(extra)


main()
