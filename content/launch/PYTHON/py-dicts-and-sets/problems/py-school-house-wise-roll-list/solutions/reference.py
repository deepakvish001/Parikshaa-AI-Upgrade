import sys


def group_by_house(entries):
    groups = {}
    seen = set()
    for name, house in entries:
        members = groups.setdefault(house, [])
        if (name, house) not in seen:
            seen.add((name, house))
            members.append(name)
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
