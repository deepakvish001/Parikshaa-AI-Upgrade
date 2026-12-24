import sys
from bisect import bisect_left, bisect_right, insort


def load_buses(events):
    # events is a list of (word, value). Return (parcels, room_left) for every bus.
    waiting = []
    answers = []
    for word, value in events:
        if word == "parcel":
            insort(waiting, value)
            continue
        room, taken = value, 0
        while True:
            i = bisect_right(waiting, room) - 1
            if taken and i >= 0 and waiting[i] == last:
                i = bisect_left(waiting, last) - 1
            if i < 0:
                break
            last = waiting.pop(i)
            room -= last
            taken += 1
        answers.append((taken, room))
    return answers


def main():
    data = sys.stdin.read().split()
    events = [(data[i], int(data[i + 1])) for i in range(1, len(data), 2)]
    for taken, room in load_buses(events):
        print(taken, room)


main()
