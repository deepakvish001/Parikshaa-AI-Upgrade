class Repeat:
    def days(self, first):
        raise NotImplementedError


class Once(Repeat):
    def days(self, first):
        return [first]


class Every(Repeat):
    def __init__(self, gap, times):
        self._gap, self._times = gap, times

    def days(self, first):
        return [first + i * self._gap for i in range(self._times)]


class Room:
    def __init__(self):
        self._calendar = {}  # day -> [(start, end, number)]

    def is_free(self, day, start, end):
        return all(end <= s or e <= start for s, e, _ in self.entries(day))

    def put(self, day, start, end, number):
        self._calendar.setdefault(day, []).append((start, end, number))

    def drop(self, day, number):
        self._calendar[day] = [x for x in self.entries(day) if x[2] != number]

    def entries(self, day):
        return sorted(self._calendar.get(day, []))


class RoomBooker:
    def __init__(self):
        self._rooms = {}
        self._bookings = {}  # number -> (room, its days)

    def add_room(self, room):
        if room in self._rooms:
            return False
        self._rooms[room] = Room()
        return True

    def book(self, room, repeat, first, start, end):
        place = self._rooms.get(room)
        if place is None:
            return 0
        days = repeat.days(first) if isinstance(repeat, (Once, Every)) else [first]
        if not all(place.is_free(day, start, end) for day in days):
            return 0
        number = len(self._bookings) + 1
        for day in days:
            place.put(day, start, end, number)
        self._bookings[number] = (place, list(days))
        return number

    def skip_day(self, number, day):
        place, days = self._bookings.get(number, (None, []))
        if day not in days:
            return False
        days.remove(day)
        place.drop(day, number)
        return True

    def cancel(self, number):
        place, days = self._bookings.get(number, (None, []))
        for day in days:
            place.drop(day, number)
        gone = len(days)
        days.clear()
        return gone

    def busy(self, room, day):
        if room not in self._rooms:
            return []
        return [f"{s}-{e}#{n}" for s, e, n in self._rooms[room].entries(day)]

    def free(self, day, start, end):
        return [name for name, place in self._rooms.items() if place.is_free(day, start, end)]


# ---- The program around your classes. ----
class Rota(Repeat):
    def __init__(self):
        self.offsets, self.list = [], []

    def days(self, first):
        self.list[:] = [first + d for d in self.offsets]
        return self.list


def show(x):
    if isinstance(x, bool):
        return "yes" if x else "no"
    return (" ".join(x) or "-") if isinstance(x, list) else x


def main():
    desk, rota = RoomBooker(), Rota()
    for _ in range(int(input())):
        name, *w = input().split()
        if name == "room":
            print(show(desk.add_room(w[0])))
        elif name in ("once", "every", "rota"):
            first, start, end, *more = map(int, w[1:])
            rota.offsets = more[1:]
            repeat = Once() if name == "once" else Every(*more) if name == "every" else rota
            print(desk.book(w[0], repeat, first, start, end))
        elif name == "skip":
            print(show(desk.skip_day(int(w[0]), int(w[1]))))
        elif name == "cancel":
            print(desk.cancel(int(w[0])))
        elif name == "busy":
            print(show(desk.busy(w[0], int(w[1]))))
        else:
            print(show(desk.free(*map(int, w))))


main()
