class Exhibit:
    def name(self):
        raise NotImplementedError

    def value(self):
        raise NotImplementedError


class Museum:
    # TODO: a class of your own for a room may help
    def open_room(self, name, places):
        return False

    def show(self, exhibit, room, last_day):
        return False

    def move(self, exhibit_name, room):
        return False

    def value(self, room):
        return 0

    def end_day(self, day):
        return []

    def close_room(self, name):
        return []


# ---- The program around your class. ----
class Piece(Exhibit):
    def __init__(self, name, price):
        self.label, self.price = name, price

    def name(self):
        return self.label

    def value(self):
        return self.price


def main():
    pieces, museum = {}, Museum()

    def yes(answer):
        print("yes" if answer else "no")

    def home(back):
        print(" ".join(e.name() if pieces[e.name()] is e else "copy" for e in back) or "-")

    for _ in range(int(input())):
        name, a, *rest = input().split()
        if name == "piece":
            if a in pieces:
                print("taken")
            else:
                pieces[a] = Piece(a, int(rest[0]))
        elif name in ("price", "show") and a not in pieces:
            print("unknown")
        elif name == "price":
            pieces[a].price = int(rest[0])
        elif name == "open":
            yes(museum.open_room(a, int(rest[0])))
        elif name == "show":
            yes(museum.show(pieces[a], rest[0], int(rest[1])))
        elif name == "move":
            yes(museum.move(a, rest[0]))
        elif name == "value":
            print(museum.value(a))
        elif name == "day":
            home(museum.end_day(int(a)))
        else:
            home(museum.close_room(a))


main()
