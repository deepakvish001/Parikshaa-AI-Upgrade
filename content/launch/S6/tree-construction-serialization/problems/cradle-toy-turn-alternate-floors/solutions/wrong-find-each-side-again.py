import sys


def turned_record(record):
    # Return the record of the toy after the swaps.
    m = len(record)
    left = [-1] * m
    right = [-1] * m
    places = []
    for i in range(m):
        if places:
            owner, side = places.pop()
            if side == 0:
                left[owner] = i
            else:
                right[owner] = i
        if record[i]:
            places.append((i, 1))
            places.append((i, 0))
    turned = []
    stack = [(0, 1)]
    while stack:
        at, floor = stack.pop()
        turned.append(record[at])
        if record[at]:
            open_places = 1
            j = at + 1
            while open_places:
                open_places += 1 if record[j] else -1
                j += 1
        if record[at]:
            a, b = left[at], right[at]
            if floor % 2:
                a, b = b, a
            stack.append((b, floor + 1))
            stack.append((a, floor + 1))
    return turned


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(*turned_record(data[1:]))


main()
