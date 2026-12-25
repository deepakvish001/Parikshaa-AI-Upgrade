import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    rows = [(data[1 + 2 * i], int(data[2 + 2 * i])) for i in range(n)]
    for name, marks in sorted(rows, key=lambda r: (-r[1], r[0])):
        print(name, marks)


main()
