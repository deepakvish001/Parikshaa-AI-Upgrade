import itertools
import sys


def box(name, start, step):
    for t in itertools.count(start, step):
        yield t, name


def timetable(streams):
    heads = [next(s) for s in streams]
    while True:
        best = 0
        for i in range(1, len(heads)):
            if heads[i][0] < heads[best][0]:
                best = i
        yield heads[best]
        heads[best] = next(streams[best])


data = sys.stdin.read().split()
k, m = int(data[0]), int(data[1])
streams = [box(data[2 + 3 * i], int(data[3 + 3 * i]), int(data[4 + 3 * i])) for i in range(k)]
for minute, name in itertools.islice(timetable(streams), m):
    print(minute, name)
