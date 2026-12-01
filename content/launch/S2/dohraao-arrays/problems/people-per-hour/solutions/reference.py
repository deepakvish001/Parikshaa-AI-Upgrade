import sys

HOURS = 24


def hour_counts(starts, ends):
    # cnt[h] = how many visitors are inside during hour h. A visitor is inside in every hour s..e, both included.
    cnt = [0] * HOURS
    for k in range(len(starts)):
        s = starts[k]
        e = ends[k]  # viz: visitor
        for h in range(s, e + 1):
            cnt[h] += 1
    return cnt


def busiest_hour(cnt):
    # Only a strictly bigger count replaces best, so on a tie the smallest hour stays.
    best = 0
    for h in range(1, HOURS):
        if cnt[h] > cnt[best]:
            best = h  # viz: better
    return best


def empty_hours(cnt):
    # Every one of the 24 hours is checked, also the ones before the first visitor and after the last.
    empty = 0
    for h in range(HOURS):
        if cnt[h] == 0:
            empty += 1
    return empty  # viz: empty


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    starts = [int(x) for x in data[1:1 + 2 * n:2]]
    ends = [int(x) for x in data[2:2 + 2 * n:2]]
    cnt = hour_counts(starts, ends)
    print(" ".join(map(str, cnt)))
    print(busiest_hour(cnt))
    print(empty_hours(cnt))


main()
