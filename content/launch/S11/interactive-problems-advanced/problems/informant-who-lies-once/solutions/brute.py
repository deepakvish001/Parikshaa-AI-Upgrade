import sys


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        x = int(data[2 + 3 * i])
        print(x if x > 0 else "sure")


main()
