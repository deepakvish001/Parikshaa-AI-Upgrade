import sys


def main():
    data = sys.stdin.read().split()
    for at in range(1, 4 * int(data[0]) + 1, 4):
        low, high, c, k = (int(v) for v in data[at:at + 4])
        y = -1
        while k:
            y += 1
            if low <= y ^ c <= high:
                k -= 1
        print(y)


main()
