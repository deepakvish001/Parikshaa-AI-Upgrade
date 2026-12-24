import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    w, total = data[1], 0
    for x in sorted(data[2:], reverse=True):
        if total < w:
            total += x
    print(total if total >= w else -1)


main()
