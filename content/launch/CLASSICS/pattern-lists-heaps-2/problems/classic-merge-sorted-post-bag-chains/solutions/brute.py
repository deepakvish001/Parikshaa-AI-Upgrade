import sys


def main():
    data = sys.stdin.read().split()
    pins = []
    at = 1
    for _ in range(int(data[0])):
        c = int(data[at])
        pins += [int(x) for x in data[at + 1:at + 1 + c]]
        at += 1 + c
    pins.sort()
    print(" ".join(map(str, pins)) if pins else "EMPTY")


main()
