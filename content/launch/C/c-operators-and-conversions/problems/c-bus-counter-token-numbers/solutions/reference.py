import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    s, q = data[0], data[1]
    top = s
    last = s - 1
    for kind in data[2:2 + q]:
        if kind == 1:
            print(top)
            top += 1
        elif top - last == 1:
            print(-1)
        elif kind == 2:
            last += 1
            print(last)
        else:
            top -= 1
            print(top)
    print(top, last)


main()
