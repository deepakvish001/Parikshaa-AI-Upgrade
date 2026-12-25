import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    at = 1
    common = None
    for _ in range(data[0]):
        m = data[at]
        row = set(data[at + 1:at + 1 + m])
        at += 1 + m
        common = row if common is None else common & row
    print(len(common))
    if common:
        print(*sorted(common))


main()
