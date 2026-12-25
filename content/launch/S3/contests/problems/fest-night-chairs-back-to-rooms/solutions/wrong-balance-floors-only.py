import sys


def carry_minutes(from_room, to_room):
    # One chair went from from_room[i] to to_room[i]. Return the fewest minutes to restore every room.
    balance = {}
    for a, b in zip(from_room, to_room):
        balance[a] = balance.get(a, 0) - 1
        balance[b] = balance.get(b, 0) + 1  # viz: move
    extra, missing = {}, {}
    total = 0
    for room, change in balance.items():
        floor = room // 100
        if change > 0:
            extra[floor] = extra.get(floor, 0) + change
            total += change
        elif change < 0:
            missing[floor] = missing.get(floor, 0) - change
    same = sum(min(count, missing.get(floor, 0)) for floor, count in extra.items())
    floors = set(extra) | set(missing)
    return 3 * sum(max(extra.get(f, 0) - missing.get(f, 0), 0) for f in floors)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(carry_minutes(data[1 : 1 + 2 * n : 2], data[2 : 2 + 2 * n : 2]))


main()
