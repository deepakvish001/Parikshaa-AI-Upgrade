import sys
from collections import OrderedDict


class Rack:
    def __init__(self, room):
        self.room = room
        self.items = OrderedDict()

    def trim(self):
        gone = []
        while len(self.items) > self.room:
            gone.append(self.items.popitem(last=False)[0])
        return gone


def main():
    rows = sys.stdin.read().splitlines()
    _, a, b = rows[0].split()
    racks = {"1": Rack(int(a)), "2": Rack(int(b))}
    for row in rows[1:]:
        w = row.split()
        r = racks[w[1]]
        if w[0] == "place":
            r.items[w[2]] = w[3]
            r.items.move_to_end(w[2])
            print(" ".join(r.trim()) or "-")
        elif w[0] == "use":
            if w[2] in r.items:
                r.items.move_to_end(w[2])
            print(r.items.get(w[2], -1))
        elif w[0] == "resize":
            r.room = int(w[2])
            print(" ".join(r.trim()) or "-")
        else:
            print(len(r.items))


main()
