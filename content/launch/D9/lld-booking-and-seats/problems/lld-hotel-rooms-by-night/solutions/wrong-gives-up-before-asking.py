class Tariff:
    def night_price(self, base, day):
        raise NotImplementedError


class RoomType:
    def __init__(self, rooms, base):
        self.rooms, self.base = rooms, base
        self.taken = {}

    def free(self, day):
        return self.rooms - self.taken.get(day, 0)

    def take(self, day, count):
        self.taken[day] = self.taken.get(day, 0) + count


class Booking:
    def __init__(self, room_type):
        self.room_type = room_type
        self.nights = {}

    def fits(self, days):
        return all(day in self.nights or self.room_type.free(day) > 0 for day in days)

    def move_to(self, days, tariff):
        old, self.nights = self.nights, {}
        for day in old:
            self.room_type.take(day, -1)
        for day in days:
            self.room_type.take(day, 1)
            self.nights[day] = old[day] if day in old else tariff.night_price(self.room_type.base, day)


class Hotel:
    def __init__(self, tariff):
        self._tariff = tariff
        self._types = {}
        self._bookings = {}
        self._last = 0

    def add_type(self, type, rooms, base):
        if type in self._types:
            return False
        self._types[type] = RoomType(rooms, base)
        return True

    def set_tariff(self, tariff):
        self._tariff = tariff

    def free(self, type, arrive, leave):
        if type not in self._types:
            return 0
        return min(self._types[type].free(day) for day in range(arrive, leave))

    def book(self, type, arrive, leave):
        if self.free(type, arrive, leave) == 0:
            return 0
        self._last += 1
        self._bookings[self._last] = Booking(self._types[type])
        self.change(self._last, arrive, leave)
        return self._last

    def change(self, number, arrive, leave):
        booking = self._bookings.get(number)
        days = range(arrive, leave)
        if booking is None:
            return False
        if not booking.fits(days):
            booking.move_to([], self._tariff)
            return False
        booking.move_to(days, self._tariff)
        return True

    def cancel(self, number):
        booking = self._bookings.pop(number, None)
        if booking is None:
            return False
        booking.move_to([], self._tariff)
        return True

    def prices(self, number):
        booking = self._bookings.get(number)
        return [] if booking is None else list(booking.nights.values())


# ---- The program around your classes. ----
class Plain(Tariff):
    def night_price(self, base, day):
        return base


class Season(Tariff):
    def __init__(self, first, last, percent):
        self.first, self.last, self.percent = first, last, percent

    def night_price(self, base, day):
        return base + (base * self.percent // 100 if self.first <= day <= self.last else 0)


def main():
    hotel = Hotel(Plain())
    for _ in range(int(input())):
        name, *rest = input().split()
        a = [int(x) if x.isdigit() else x for x in rest]
        if name == "plain":
            hotel.set_tariff(Plain())
        elif name == "season":
            hotel.set_tariff(Season(*a))
        elif name == "type":
            print("yes" if hotel.add_type(rest[0], a[1], a[2]) else "no")
        elif name == "free":
            print(hotel.free(rest[0], a[1], a[2]))
        elif name == "book":
            print(hotel.book(rest[0], a[1], a[2]))
        elif name == "change":
            print("yes" if hotel.change(*a) else "no")
        elif name == "cancel":
            print("yes" if hotel.cancel(*a) else "no")
        else:
            prices = hotel.prices(*a)
            print(" ".join(map(str, prices)) or "-")
            prices.clear()


main()
