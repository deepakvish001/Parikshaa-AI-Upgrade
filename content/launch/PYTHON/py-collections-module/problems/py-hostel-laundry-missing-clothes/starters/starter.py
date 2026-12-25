import sys
from collections import Counter, defaultdict


def missing_clothes(events):
    # TODO: your code here
    return {}


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    events = [(data[1 + 3 * i], int(data[2 + 3 * i]), data[3 + 3 * i]) for i in range(n)]
    missing = missing_clothes(events)
    for room in sorted(missing):
        print(f"{room}: " + " ".join(f"{item}={count}" for item, count in missing[room]))
    if not missing:
        print("all returned")


main()
