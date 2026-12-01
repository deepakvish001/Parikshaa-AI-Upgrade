import sys
from itertools import accumulate

# Checklist: (1) a time HH:MM is minute 60 * HH + MM of the day, 0..1439; (2) an event covers its
# start and its end minute (both inclusive); (3) if end < start it crosses midnight and covers
# start..1439 and 0..end; (4) a minute is busy if 1+ events of the hall cover it, a clash minute if
# 2+ do; (5) a clash block is a maximal run of clash minutes, never wrapping past 23:59; (6) print
# the blocks by hall, then by start, then the hall with the most busy minutes (smallest on a tie).
# State: for every hall, a difference array of 1441 counters; a prefix sum turns it into the
# number of events covering each minute.
out = []
DAY = 1440


def minute(text):
    return int(text[:2]) * 60 + int(text[3:])


def clock(m):
    return f"{m // 60:02d}:{m % 60:02d}"


def cover(diff, a, b):
    # Add 1 to every minute from a to b, both inclusive.
    diff[a] += 1
    diff[b + 1] -= 1


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    halls = {}
    for i in range(n):
        h, s, e = int(data[1 + 3 * i]), minute(data[2 + 3 * i]), minute(data[3 + 3 * i])
        diff = halls.get(h)
        if diff is None:
            diff = halls[h] = [0] * (DAY + 1)
        if s <= e:
            cover(diff, s, e)
        else:
            cover(diff, s, DAY - 1)
            cover(diff, 0, e)
    blocks = []
    best_hall, best_busy = 0, -1
    for h in sorted(halls):
        count = list(accumulate(halls[h]))
        busy = DAY - count[:DAY].count(0)
        m = 0
        while m < DAY:
            if count[m] >= 2:
                first = m
                while m + 1 < DAY and count[m + 1] >= 2:
                    m += 1
                blocks.append(f"{h} {clock(first)} {clock(m)}")    # viz: block
            m += 1
        if busy > best_busy:
            best_hall, best_busy = h, busy                          # viz: busy
    out.append(str(len(blocks)))
    out.extend(blocks)
    out.append(f"{best_hall} {best_busy}")
    sys.stdout.write("\n".join(out) + "\n")


main()
