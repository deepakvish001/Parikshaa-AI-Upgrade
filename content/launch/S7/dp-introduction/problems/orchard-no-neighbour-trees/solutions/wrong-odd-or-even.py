import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    ripe = data[1:]
    print(max(sum(ripe[0::2]), sum(ripe[1::2])))


main()
