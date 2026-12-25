import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    d, rest = data[1], data[2:]
    count, mark = 1, rest[0]
    while True:
        good = [i for i, h in enumerate(rest) if h >= mark + d]
        if not good:
            break
        mark = rest[good[0]]
        rest = rest[good[0] + 1:]
        count += 1
    print(count, mark)


main()
