import sys


def main():
    data = iter(sys.stdin.read().split())
    slots, q = int(next(data)), int(next(data))
    shelf = {}
    for now in range(q):
        op = next(data)
        video = int(next(data))
        if op == "R":
            if video in shelf:
                entry = shelf[video]
                entry[1] += 1
                entry[2] = now
                print(entry[0])
            else:
                print(-1)
            continue
        minute = int(next(data))
        removed = -1
        if video in shelf:
            shelf[video] = [minute, shelf[video][1] + 1, now]
        else:
            if len(shelf) == slots:
                worst = None
                for other, entry in shelf.items():
                    if worst is None or (entry[1], entry[2]) < (shelf[worst][1], shelf[worst][2]):
                        worst = other
                del shelf[worst]
                removed = worst
            shelf[video] = [minute, 1, now]
        print(removed)


main()
