import sys


def main():
    data = sys.stdin.read().split()
    p = [int(x) for x in data[1:]]
    print(max((p[0] * p[k] * p[k + 1] for k in range(1, len(p) - 1)), default=0))


main()
