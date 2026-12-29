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
        self._trains, self._hotel, self._cabs = trains, hotel, cabs
        self._booked = 0
        self._steps_back = {}

    def book(self, people):
        back = []
        problem = self._take_all(people, back)
        if problem:
            self._give_back(back)
            return problem
        self._booked += 1
        self._steps_back[self._booked] = back
        return f"trip-{self._booked}"

    def cancel(self, trip):
        back = self._steps_back.pop(trip, None)
        if back is None:
            return False
        self._give_back(back)
        return True

    def _take_all(self, people, back):
        ticket = self._trains.book(people)
        if ticket == 0:
            return "no-train"
        back.append(lambda: self._trains.cancel(ticket))
        key = self._hotel.reserve((people + 1) // 2)
        if key == 0:
            return "no-room"
        back.append(lambda: self._hotel.release(key))
        sent = []
        for _ in range((people + 3) // 4):
            cab = self._cabs.send()
            if cab == 0:
                return "no-cab"
            sent.append(cab)
        for cab in sent:
            back.append(lambda cab=cab: self._cabs.call_off(cab))
        return ""

    def _give_back(self, back):
        for step in reversed(back):
            step()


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
