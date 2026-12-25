import sys


def main():
    data = sys.stdin.read().split()
    at = 1
    total = 0
    for _ in range(int(data[0])):
        m = int(data[at])
        for x in data[at + 1:at + 1 + m]:
            total += int(x)
        at += m + 1
    print(total)


main()
