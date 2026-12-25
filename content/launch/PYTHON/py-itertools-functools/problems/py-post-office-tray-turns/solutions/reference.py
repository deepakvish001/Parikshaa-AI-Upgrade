from itertools import chain, islice, zip_longest


def round_page(trays, skip, take):
    rounds = zip_longest(*trays)
    order = (code for code in chain.from_iterable(rounds) if code is not None)
    return list(islice(order, skip, skip + take))


def main():
    k, skip, take = map(int, input().split())
    trays = []
    for _ in range(k):
        parts = input().split()
        trays.append(map(int, parts[1:]))
    part = round_page(trays, skip, take)
    print(" ".join(map(str, part)) if part else "EMPTY")


main()
