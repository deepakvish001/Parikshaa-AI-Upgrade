import sys


def gap(a, b):
    return sum((x - y) ** 2 for x, y in zip(a, b))


def nearest(point, numbers, table, count):
    return sorted(numbers, key=lambda i: (gap(point, table[i]), i))[:count]


def main():
    rows = [[int(x) for x in s.split()] for s in sys.stdin.read().strip().split("\n")]
    at = 1
    for _ in range(rows[0][0]):
        n, d, r, q, probe, k = rows[at]
        notes = rows[at + 1:at + 1 + n]
        rooms = rows[at + 1 + n:at + 1 + n + r]
        asks = rows[at + 1 + n + r:at + 1 + n + r + q]
        at += 1 + n + r + q
        inside = [[] for _ in range(r)]
        for i in range(n):
            inside[nearest(notes[i], range(r), rooms, 1)[0]].append(i)
        share = caught = 0
        for a in asks:
            read = []
            for x in nearest(a, range(r), rooms, probe):
                read += inside[x]
            given = nearest(a, read, notes, k)
            catch = len(set(given) & set(nearest(a, range(n), notes, k)))
            print(len(read), catch, *(given + [-1] * (k - len(given))))
            share += len(read) / n
            caught += catch / k
        print("%.6f %.6f" % (share / q, caught / q))


main()
