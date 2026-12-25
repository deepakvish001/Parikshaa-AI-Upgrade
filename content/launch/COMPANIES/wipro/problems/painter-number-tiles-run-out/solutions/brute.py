import sys


def main():
    first, tiles = map(int, sys.stdin.read().split())
    house = first
    while tiles >= len(str(house)):
        tiles -= len(str(house))
        house += 1
    print(house - 1 if house > first else 0)


main()
