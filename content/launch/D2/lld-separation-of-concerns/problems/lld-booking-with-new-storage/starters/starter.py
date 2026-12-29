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


class OldBookings:
    # The old script. It works, but rules, list and sentences are one piece.
    def __init__(self):
        self.bookings = []

    def book(self, id, room, start, end):
        if start >= end:
            return f"{id} bad-time"
        for b in self.bookings:
            if b.id == id:
                return f"{id} same-id"
        for b in self.bookings:
            if b.room == room and start < b.end and b.start < end:
                return f"{id} clash"
        self.bookings.append(Booking(id, room, start, end))
        return f"{id} booked"

    def cancel(self, id):
        for b in self.bookings:
            if b.id == id:
                self.bookings.remove(b)
                return f"{id} cancelled"
        return f"{id} unknown"


class MemoryStore(BookingStore):
    def add(self, booking):
        pass  # TODO

    def remove(self, id):
        pass

    def all(self):
        return []


class BookingDesk:
    def __init__(self, store):
        pass

    def book(self, id, room, start, end):
        return ""

    def move(self, id, start, end):
        return ""

    def cancel(self, id):
        return ""

    def day(self, room):
        return []


class BookingScreen:
    def __init__(self, desk, output):
        pass

    def book(self, id, room, start, end):
        pass

    def move(self, id, start, end):
        pass

    def cancel(self, id):
        pass

    def day(self, room):
        pass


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
