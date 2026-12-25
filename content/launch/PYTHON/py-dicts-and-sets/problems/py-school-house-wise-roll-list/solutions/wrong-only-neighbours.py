import sys


def group_by_house(entries):
    groups = {}
    last = None
    for name, house in entries:
        if house != last:
            groups[house] = []
            last = house
        if name not in groups[house]:
            groups[house].append(name)
    return groups


def main():
    words = sys.stdin.read().split()
    n = int(words[0])
    entries = [(words[1 + 2 * i], words[2 + 2 * i]) for i in range(n)]
    before = list(entries)
    for house, names in group_by_house(entries).items():
        print(house, len(names), " ".join(names))
    if entries != before:
        print("the list of entries was changed")


main()
