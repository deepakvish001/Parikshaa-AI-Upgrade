import sys


def main():
    data = sys.stdin.read().split()
    homes = []
    for kind, s in zip(data[1::2], data[2::2]):
        if kind == "+":
            homes.append(s)
        else:
            homes.remove(s)
        pieces = set()
        for way in homes:
            for size in range(1, len(way) + 1):
                pieces.add(way[:size])
        print(len(pieces))


main()
