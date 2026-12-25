import sys


def main():
    data = sys.stdin.read().split()
    left = [int(x) for x in data[1:]]
    out = []
    while left:
        low = min(left)
        left.remove(low)
        out.append(low)
    print(*out)


main()
