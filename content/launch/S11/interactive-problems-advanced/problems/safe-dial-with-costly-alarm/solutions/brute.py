import sys


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        print(int(data[5 + 5 * i]))


main()
