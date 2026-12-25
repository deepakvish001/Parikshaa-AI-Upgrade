import sys
import pandas as pd


def bag_counts(codes, renames, bag_of, bags):
    # counts per bag, then the held parcels
    return [0] * (len(bags) + 1)


def main():
    data = iter(sys.stdin.read().split())
    for _ in range(int(next(data))):
        renames = {}
        for _ in range(int(next(data))):
            old = next(data)
            renames[old] = next(data)
        bag_of = {}
        for _ in range(int(next(data))):
            code = next(data)
            bag_of[code] = next(data)
        bags = [next(data) for _ in range(int(next(data)))]
        codes = pd.Series([next(data) for _ in range(int(next(data)))])
        print(*bag_counts(codes, renames, bag_of, bags))


main()
