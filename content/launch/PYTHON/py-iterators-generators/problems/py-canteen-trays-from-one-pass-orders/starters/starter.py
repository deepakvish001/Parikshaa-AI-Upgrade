import sys
from itertools import chain, cycle, islice, repeat


def trays(orders, cap):
    # orders can be read only once; yield (orders_on_tray, plates)
    yield from ()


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
