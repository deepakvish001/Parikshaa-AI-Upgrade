import sys


def stand_ups(rows, seats):
    taken = {}
    total = 0
    depth = {"A": 2, "B": 1, "C": 0, "D": 0, "E": 1, "F": 2}
    for row, seat in zip(rows, seats):
        mask = taken.get(row, 0)
        total += sum((mask >> b) & 1 for b in range(depth[seat]))
        taken[row] = mask | (1 << depth[seat])  # viz: sit
    return total


def main():
    data = sys.stdin.read().split()
    p = int(data[0])
    rows = [int(x) for x in data[1:2 * p + 1:2]]
    seats = data[2:2 * p + 2:2]
    print(stand_ups(rows, seats))


main()
