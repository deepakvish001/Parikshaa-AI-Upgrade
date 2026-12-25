import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    readings = [0]
    for x in data[1:]:
        readings += [r ^ x for r in readings]
    print(sum(r * r for r in readings) % 1000000007)


main()
