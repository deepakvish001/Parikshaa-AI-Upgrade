import sys
import pandas as pd


def bag_counts(codes, renames, bag_of, bags):
    current = codes
    for old, new in renames.items():
        current = current.replace(old, new)
    where = current.map(bag_of)
    counts = where.value_counts().reindex(bags, fill_value=0)
    return [int(x) for x in counts] + [int(where.isna().sum())]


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
