class Booking:
    def __init__(self, id, room, start, end):
        self.id, self.room, self.start, self.end = id, room, start, end


class BookingStore:
    def add(self, booking):
        raise NotImplementedError

    def remove(self, id):
        raise NotImplementedError

    def all(self):
        raise NotImplementedError


class Output:
    def line(self, text):
        raise NotImplementedError


class MemoryStore(BookingStore):
    def __init__(self):
        self._bookings = []

    def add(self, booking):
        self._bookings.append(booking)

    def remove(self, id):
        self._bookings = [b for b in self._bookings if b.id != id]

    def all(self):
        return list(self._bookings)


class BookingDesk:
    def __init__(self, store):
        self._store = self
        self._real = store
        self._known = store.all()

    def all(self):
        return self._known

    def add(self, booking):
        self._real.add(booking)
        self._known = self._known + [booking]

    def remove(self, id):
        self._real.remove(id)
        self._known = [b for b in self._known if b.id != id]

    def book(self, id, room, start, end):
        if start >= end:
            return "bad-time"
        if self._find(id):
            return "same-id"
        wanted = Booking(id, room, start, end)
        if self._clashes(wanted):
            return "clash"
        self._store.add(wanted)
        return "booked"

    def move(self, id, start, end):
        old = self._find(id)
        if not old:
            return "unknown"
        if start >= end:
            return "bad-time"
        wanted = Booking(id, old.room, start, end)
        if self._clashes(wanted):
            return "clash"
        self._store.remove(id)
        self._store.add(wanted)
        return "moved"

    def cancel(self, id):
        if not self._find(id):
            return "unknown"
        self._store.remove(id)
        return "cancelled"

    def day(self, room):
        found = [b for b in self._store.all() if b.room == room]
        return sorted(found, key=lambda b: b.start)

    def _find(self, id):
        return next((b for b in self._store.all() if b.id == id), None)

    def _clashes(self, wanted):
        return any(b.id != wanted.id and b.start < wanted.end and wanted.start < b.end for b in self.day(wanted.room))


class BookingScreen:
    def __init__(self, desk, output):
        self._desk, self._output = desk, output

    def book(self, id, room, start, end):
        self._output.line(f"{id} {self._desk.book(id, room, start, end)}")

    def move(self, id, start, end):
        self._output.line(f"{id} {self._desk.move(id, start, end)}")

    def cancel(self, id):
        self._output.line(f"{id} {self._desk.cancel(id)}")

    def day(self, room):
        bookings = self._desk.day(room)
        for b in bookings:
            self._output.line(f"{room} {b.start}-{b.end} {b.id}")
        if not bookings:
            self._output.line(f"{room} free")


# ---- The program around your classes. ----
class RowStore(BookingStore):
    def __init__(self):
        self.rows = []

    def add(self, booking):
        self.rows.insert(0, f"{booking.id} {booking.room} {booking.start} {booking.end}")

    def remove(self, id):
        self.rows = [row for row in self.rows if row.split()[0] != id]

    def all(self):
        parts = [row.split() for row in self.rows]
        return [Booking(p[0], p[1], int(p[2]), int(p[3])) for p in parts]


class NumberedOutput(Output):
    def __init__(self):
        self.lines = 0

    def line(self, text):
        self.lines += 1
        print(self.lines, text)


def main():
    stores = {"memory": MemoryStore(), "rows": RowStore()}
    output = NumberedOutput()
    store = stores["memory"]
    screen, phone = BookingScreen(BookingDesk(store), output), BookingDesk(store)
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "use":
            store = stores[a[0]]
            screen, phone = BookingScreen(BookingDesk(store), output), BookingDesk(store)
        elif name == "book":
            screen.book(a[0], a[1], int(a[2]), int(a[3]))
        elif name == "move":
            screen.move(a[0], int(a[1]), int(a[2]))
        elif name == "cancel":
            screen.cancel(a[0])
        elif name == "day":
            screen.day(a[0])
        elif name == "phone":
            print("phone", phone.book(a[0], a[1], int(a[2]), int(a[3])))
        else:
            got = store.all()
            print("raw", " ".join(sorted(b.id for b in got)) or "-")
            got.clear()


main()
