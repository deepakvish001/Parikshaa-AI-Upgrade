import sys
from itertools import chain, cycle, islice, repeat


def trays(orders, cap):
    tray = []
    for x in orders:
        if tray and (x == 0 or sum(tray) + x > cap):
            yield len(tray), sum(tray)
            tray = []
        if x:
            tray.append(x)
            if sum(tray) == cap:
                yield len(tray), sum(tray)
                tray = []
    if tray:
        yield len(tray), sum(tray)


def main():
    data = list(map(int, sys.stdin.read().split()))
    cap, rounds, m, n = data[:4]
    register = data[4:4 + n]
    read = 0

    def feed():
        nonlocal read
        source = cycle(register) if rounds == 0 else chain.from_iterable(repeat(register, rounds))
        for x in source:
            read += 1
            yield x

    sent = 0
    for held, plates in islice(trays(feed(), cap), m):
        sent += 1
        print(held, plates, read)
    print("trays", sent)


main()
