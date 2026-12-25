import sys


def stand_ups(rows, seats):
    taken = {}
    total = 0
    between = {"A": (1, 2), "B": (2,), "C": (), "D": (), "E": (3,), "F": (4, 3)}
    for row, seat in zip(rows, seats):
        mask = taken.get(row, 0)
        total += sum((mask >> b) & 1 for b in between[seat])
        taken[row] = mask | (1 << "ABCDEF".index(seat))  # viz: sit
    return total


def main():
    data = sys.stdin.read().split()
    p = int(data[0])
    rows = [int(x) for x in data[1:2 * p + 1:2]]
    seats = data[2:2 * p + 2:2]
    print(stand_ups(rows, seats))


main()
