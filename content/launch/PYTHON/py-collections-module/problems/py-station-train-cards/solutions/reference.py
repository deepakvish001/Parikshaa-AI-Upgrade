import sys
from collections import namedtuple


Train = namedtuple("Train", "number platform late")


def delay(t, m):
    return t._replace(late=t.late + m)


def move(t, p):
    return t._replace(platform=p)


def worst(trains):
    return min(trains, key=lambda t: (-t.late, t.number))


def show(t):
    number, platform, late = t
    print(number, platform, late)


def main():
    lines = sys.stdin.read().split("\n")
    n, q = map(int, lines[0].split())
    trains = [Train(*map(int, lines[i].split())) for i in range(1, n + 1)]
    kept = None
    for text in lines[n + 1:n + q + 1]:
        part = text.split()
        cmd = part[0]
        if cmd == "D":
            i = int(part[1]) - 1
            trains[i] = delay(trains[i], int(part[2]))
        elif cmd == "M":
            i = int(part[1]) - 1
            trains[i] = move(trains[i], int(part[2]))
        elif cmd == "K":
            kept = trains[int(part[1]) - 1]
        elif cmd == "O":
            if kept is None:
                print("-")
            else:
                show(kept)
        elif cmd == "S":
            t = trains[int(part[1]) - 1]
            print(t.number, t[1], t.late)
        else:
            show(worst(trains))


main()
