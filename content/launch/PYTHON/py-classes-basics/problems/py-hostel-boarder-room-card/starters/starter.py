import sys


stub


def show(b):
    print(b.name, b.room, b.moves)


def main():
    lines = sys.stdin.read().split("\n")
    n, q = map(int, lines[0].split())
    cards = []
    for k in range(1, n + 1):
        name, room = lines[k].split()
        cards.append(Boarder(name, int(room)))
    for k in range(n + 1, n + q + 1):
        p = lines[k].split()
        a = cards[int(p[1]) - 1]
        if p[0] == "M":
            a.move(int(p[2]))
        elif p[0] == "S":
            b = cards[int(p[2]) - 1]
            x, y = a.room, b.room
            a.move(y)
            b.move(x)
        else:
            show(a)
    for c in cards:
        show(c)


main()
