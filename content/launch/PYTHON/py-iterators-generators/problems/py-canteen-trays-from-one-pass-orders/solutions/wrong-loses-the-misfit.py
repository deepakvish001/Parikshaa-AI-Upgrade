import sys
from itertools import chain, cycle, islice, repeat


def trays(orders, cap):
    held = plates = 0
    for x in orders:
        if x == 0:
            if held:
                yield held, plates
                held = plates = 0
            continue
        if plates + x > cap:
            yield held, plates
            held = plates = 0
            continue
        held += 1
        plates += x
        if plates == cap:
            yield held, plates
            held = plates = 0
    if held:
        yield held, plates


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
