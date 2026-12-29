class Exhibit:
    def name(self):
        raise NotImplementedError

    def value(self):
        raise NotImplementedError


class Room:
    def __init__(self, places):
        self._places = places
        self._loans = []  # (exhibit, last day)

    def is_full(self):
        return len(self._loans) == self._places

    def take_in(self, loan):
        self._loans.append(loan)
        self._sum = getattr(self, "_sum", {})
        self._sum[loan[0].name()] = loan[0].value()

    def find(self, name):
        return next((loan for loan in self._loans if loan[0].name() == name), None)

    def value(self):
        return sum(self._sum[exhibit.name()] for exhibit, _ in self._loans)

    def remove(self, loans):
        self._loans = [loan for loan in self._loans if loan not in loans]

    def loans_until(self, day):
        return [loan for loan in self._loans if loan[1] <= day]

    def exhibits(self):
        return [exhibit for exhibit, _ in self._loans]


class Museum:
    def __init__(self):
        self._rooms = {}

    def open_room(self, name, places):
        if name in self._rooms:
            return False
        self._rooms[name] = Room(places)
        return True

    def _room_with(self, exhibit_name):
        return next((r for r in self._rooms.values() if r.find(exhibit_name)), None)

    def _has_place(self, room):
        return room in self._rooms and not self._rooms[room].is_full()

    def show(self, exhibit, room, last_day):
        if not self._has_place(room) or self._room_with(exhibit.name()):
            return False
        self._rooms[room].take_in((exhibit, last_day))
        return True

    def move(self, exhibit_name, room):
        old = self._room_with(exhibit_name)
        if old is None or not self._has_place(room) or old is self._rooms[room]:
            return False
        loan = old.find(exhibit_name)
        old.remove([loan])
        self._rooms[room].take_in(loan)
        return True

    def value(self, room):
        return self._rooms[room].value() if room in self._rooms else 0

    def end_day(self, day):
        back = []
        for room in self._rooms.values():
            over = room.loans_until(day)
            room.remove(over)
            back += [exhibit for exhibit, _ in over]
        return back

    def close_room(self, name):
        room = self._rooms.pop(name, None)
        return room.exhibits() if room else []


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
