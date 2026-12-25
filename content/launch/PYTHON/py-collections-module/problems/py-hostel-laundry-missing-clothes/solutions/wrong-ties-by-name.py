import sys
from collections import Counter, defaultdict


def missing_clothes(events):
    given = defaultdict(Counter)
    back = defaultdict(Counter)
    for kind, room, item in events:
        side = given if kind == "G" else back
        side[room][item] += 1
    missing = {}
    for room in given:
        lost = given[room] - back[room]
        if lost:
            missing[room] = sorted(lost.items(), key=lambda p: (-p[1], p[0]))
    return missing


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
