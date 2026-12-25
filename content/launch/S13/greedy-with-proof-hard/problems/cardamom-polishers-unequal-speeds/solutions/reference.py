import sys


def best_value(T, speeds, lots):
    # lots holds (kilograms, rupees). Return the largest earning.
    m = len(speeds)
    limit = [0]  # limit[k]: what k lots can get together
    for s in sorted(speeds, reverse=True):
        limit.append(limit[-1] + s * T)
    largest = []  # the m - 1 largest amounts so far, from large to small
    used = earned = 0
    for kilos, rupees in sorted(lots, key=lambda lot: -lot[1]):
        room = limit[m] - used
        before = 0
        for k, amount in enumerate(largest):
            if limit[k + 1] - before < room:
                room = limit[k + 1] - before
            before += amount
        room = min(room, limit[len(largest) + 1] - before)
        give = min(kilos, room)
        used += give
        earned += give * rupees  # viz: lot
        place = len(largest)
        while place > 0 and largest[place - 1] < give:
            place -= 1
        largest.insert(place, give)
        if len(largest) == m:
            largest.pop()
    return earned


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m, T = data[:3]
    lots = list(zip(data[3 + m::2], data[4 + m::2]))
    print(best_value(T, data[3:3 + m], lots))


main()
