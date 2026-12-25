import heapq
import itertools
import sys


def box(name, start, step):
    for t in itertools.count(start, step):
        yield t, name


# Return the pairs of all streams in order of minute. Every stream is endless.
def timetable(streams):
    return []


def main():
    data = sys.stdin.read().split()
    k, m = int(data[0]), int(data[1])
    streams = []
    for i in range(k):
        streams.append(box(data[2 + 3 * i], int(data[3 + 3 * i]), int(data[4 + 3 * i])))
    out = []
    for minute, name in itertools.islice(timetable(streams), m):
        out.append(f"{minute} {name}")
    print("\n".join(out))


main()
