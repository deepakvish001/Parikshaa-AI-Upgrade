class Trains:
    def __init__(self):
        self.free, self._tickets, self._last = 0, {}, 100

    def book(self, people):
        if people > self.free:
            print("train no")
            return 0
        self._last += 1
        self.free -= people
        self._tickets[self._last] = people
        print("train", self._last, "for", people)
        return self._last

    def cancel(self, ticket):
        self.free += self._tickets.get(ticket, 0)
        print("train", ticket, "back")


class Hotel:
    def __init__(self):
        self.free, self._keys, self._last = 0, {}, 200

    def reserve(self, rooms):
        if rooms > self.free:
            print("room no")
            return 0
        self._last += 1
        self.free -= rooms
        self._keys[self._last] = rooms
        print("room", self._last, "for", rooms)
        return self._last

    def release(self, key):
        self.free += self._keys.get(key, 0)
        print("room", key, "back")


class Cabs:
    def __init__(self):
        self.free, self._last = 0, 300

    def send(self):
        if self.free == 0:
            print("cab no")
            return 0
        self._last += 1
        self.free -= 1
        print("cab", self._last)
        return self._last

    def call_off(self, cab):
        self.free += 1
        print("cab", cab, "back")


class TravelDesk:
    def __init__(self, trains, hotel, cabs):
        pass  # TODO

    def book(self, people):
        return ""

    def cancel(self, trip):
        return False


# ---- The program around your classes. ----
def main():
    trains, hotel, cabs = Trains(), Hotel(), Cabs()
    desks = {name: TravelDesk(trains, hotel, cabs) for name in "ab"}
    for _ in range(int(input())):
        command, *a = input().split()
        if command == "stock":
            trains.free += int(a[0])
            hotel.free += int(a[1])
            cabs.free += int(a[2])
        elif command == "trip":
            print(desks[a[0]].book(int(a[1])))
        elif command == "cancel":
            print("cancelled" if desks[a[0]].cancel(int(a[1])) else "refused")
        else:
            print(trains.free, hotel.free, cabs.free)


main()
