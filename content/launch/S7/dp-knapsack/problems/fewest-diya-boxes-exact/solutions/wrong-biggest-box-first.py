import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    x = data[1]
    boxes = 0
    for s in sorted(data[2:], reverse=True):
        boxes += x // s
        x %= s
    print(boxes if x == 0 else -1)


main()
