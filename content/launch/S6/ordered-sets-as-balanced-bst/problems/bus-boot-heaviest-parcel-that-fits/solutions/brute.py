import sys


def main():
    data = sys.stdin.read().split()
    waiting = []
    for i in range(1, len(data), 2):
        value = int(data[i + 1])
        if data[i] == "parcel":
            waiting.append(value)
            continue
        room, taken = value, 0
        while True:
            fitting = [w for w in waiting if w <= room]
            if not fitting:
                break
            best = max(fitting)
            waiting.remove(best)
            room -= best
            taken += 1
        print(taken, room)


main()
