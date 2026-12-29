class Vehicle:
    def name(self):
        raise NotImplementedError


class Seats:
    def board(self, people):
        raise NotImplementedError


class Cargo:
    def load(self, kilos):
        raise NotImplementedError


class Charges:
    def charge(self, units):
        raise NotImplementedError


class Bus(Vehicle, Seats):
    def __init__(self, name, seats):
        pass  # TODO

    def name(self):
        return ""

    def board(self, people):
        return 0


class Truck(Vehicle, Cargo):
    def __init__(self, name, kilos):
        pass

    def name(self):
        return ""

    def load(self, kilos):
        return 0


class Van(Vehicle, Seats, Cargo, Charges):
    def __init__(self, name, places, units):
        pass

    def name(self):
        return ""

    def board(self, people):
        return 0

    def load(self, kilos):
        return 0

    def charge(self, units):
        return 0


class Hub:
    def arrive(self, vehicle):
        return False

    def leave(self, name):
        return False

    def seat_people(self, n):
        return n

    def load_goods(self, n):
        return n

    def give_power(self, n):
        return n

    def who_can(self, what):
        return []


# ---- The program around your classes. ----
class Boat(Vehicle, Seats, Charges):
    asked = 0

    def __init__(self, name, seats, units):
        self._name, self.free, self.need = name, seats, units

    def name(self):
        return self._name

    def board(self, people):
        Boat.asked += 1
        took = min(people, self.free) // 2 * 2
        self.free -= took
        return took

    def charge(self, units):
        Boat.asked += 1
        took = min(units, self.need)
        self.need -= took
        return took


class Cycle(Vehicle):
    def __init__(self, name):
        self._name = name

    def name(self):
        return self._name


def main():
    kinds = {"bus": Bus, "truck": Truck, "van": Van, "boat": Boat, "cycle": Cycle}
    hub, made = Hub(), {}
    for _ in range(int(input())):
        word, *rest = input().split()
        if word in kinds:
            made[rest[0]] = kinds[word](rest[0], *map(int, rest[1:]))
        elif word == "new":
            hub = Hub()
        elif word == "arrive":
            print("in" if hub.arrive(made[rest[0]]) else "already")
        elif word == "leave":
            print("left" if hub.leave(rest[0]) else "absent")
        elif word == "people":
            print(hub.seat_people(int(rest[0])))
        elif word == "goods":
            print(hub.load_goods(int(rest[0])))
        elif word == "power":
            print(hub.give_power(int(rest[0])))
        elif word == "can":
            print(" ".join(hub.who_can(rest[0])) or "-")
        else:
            print(Boat.asked)


main()
