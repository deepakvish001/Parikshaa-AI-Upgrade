import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    m = data[1]
    print("".join(">" if data[2 + 2 * i] < data[3 + 2 * i] else "<" for i in range(m)))


main()
