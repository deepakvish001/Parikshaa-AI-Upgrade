import sys
from bisect import bisect_left, insort
from heapq import heappop, heappush


def give_rooms(m, guests):
    # guests is a list of (t, p, d) in arrival order. Return (minute, room) for each.
    free = list(range(1, m + 1))
    busy = []
    now = 0
    answers = []
    for t, p, d in guests:
        now = max(now, t)
        if not free and busy[0][0] > now:
            now = busy[0][0]
        while busy and busy[0][0] <= now:
            insort(free, heappop(busy)[1])
        i = bisect_left(free, p)  # viz: seek
        if i == len(free) or (i > 0 and p - free[i - 1] <= free[i] - p):
            i -= 1
        room = free.pop(i)
        heappush(busy, (now + d, room))
        answers.append((now, room))
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    guests = [tuple(data[i:i + 3]) for i in range(2, len(data), 3)]
    for minute, room in give_rooms(data[0], guests):
        print(minute, room)


main()
