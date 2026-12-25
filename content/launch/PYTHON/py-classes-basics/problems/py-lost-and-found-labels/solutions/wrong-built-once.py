import sys


class LostItem:
    def __init__(self, label, room, count):
        self.label = label
        self.room = room
        self.count = count
        self.line = f"{label} x{count} (room {room})"

    def __str__(self):
        return self.line

    def __repr__(self):
        return f"LostItem({self.label!r}, {self.room}, {self.count})"


def main():
    lines = sys.stdin.read().split("\n")
    n, q = map(int, lines[0].split())
    box = []
    for k in range(1, n + 1):
        label, room, count = lines[k].split("|")
        box.append(LostItem(label, int(room), int(count)))
    for k in range(n + 1, n + q + 1):
        p = lines[k].split()
        if p[0] == "B":
            print(box)
            continue
        item = box[int(p[1]) - 1]
        if p[0] == "S":
            print(item)
        elif p[0] == "R":
            print(repr(item))
        elif p[0] == "F":
            print(f"{item} / {item!r}")
        else:
            item.count += int(p[2])
    print(box)


main()
