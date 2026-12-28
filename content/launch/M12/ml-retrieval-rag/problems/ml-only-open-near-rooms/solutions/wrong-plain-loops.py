import sys


def gap(a, b):
    total = 0
    for x, y in zip(a, b):
        total += (x - y) * (x - y)
    return total


def near_rooms(notes, rooms, asks, probe, k):
    home = []
    for note in notes:
        gaps = [gap(note, room) for room in rooms]
        home.append(gaps.index(min(gaps)))
    given, read, catch = [], [], []
    for ask in asks:
        order = sorted(range(len(rooms)), key=[gap(ask, room) for room in rooms].__getitem__)
        opened = set(order[:probe])
        far = [gap(ask, note) for note in notes]
        order = sorted(range(len(notes)), key=far.__getitem__)
        inside = [i for i in order if home[i] in opened]
        true = set(order[:k])
        row = inside[:k]
        read.append(len(inside))
        catch.append(len([i for i in row if i in true]))
        given.append(row + [-1] * (k - len(row)))
    return given, read, catch


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, d, r, q, probe, k = data[at:at + 6]
        at += 6
        points = []
        for count in (n, r, q):
            points.append([data[at + i * d:at + i * d + d] for i in range(count)])
            at += count * d
        given, read, catch = near_rooms(points[0], points[1], points[2], probe, k)
        for i in range(q):
            print(read[i], catch[i], *given[i])
        print("%.6f %.6f" % (sum(read) / n / q, sum(catch) / k / q))


main()
