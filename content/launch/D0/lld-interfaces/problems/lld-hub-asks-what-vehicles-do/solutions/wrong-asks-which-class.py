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
        self._name, self._free = name, seats

    def name(self):
        return self._name

    def board(self, people):
        took = min(people, self._free)
        self._free -= took
        return took


class Truck(Vehicle, Cargo):
    def __init__(self, name, kilos):
        self._name, self._room = name, kilos

    def name(self):
        return self._name

    def load(self, kilos):
        took = min(kilos, self._room)
        self._room -= took
        return took


class Van(Vehicle, Seats, Cargo, Charges):
    PER_PLACE = 20

    def __init__(self, name, places, units):
        self._name, self._places, self._need = name, places, units

    def name(self):
        return self._name

    def board(self, people):
        took = min(people, self._places)
        self._places -= took
        return took

    def load(self, kilos):
        took = min(kilos, self._places * self.PER_PLACE)
        self._places -= (took + self.PER_PLACE - 1) // self.PER_PLACE
        return took

    def charge(self, units):
        took = min(units, self._need)
        self._need -= took
        return took


class Hub:
    KINDS = {"board": Seats, "load": Cargo, "charge": Charges}

    def __init__(self):
        self._vehicles = []

    def arrive(self, vehicle):
        if any(v.name() == vehicle.name() for v in self._vehicles):
            return False
        self._vehicles.append(vehicle)
        return True

    def leave(self, name):
        stay = [v for v in self._vehicles if v.name() != name]
        gone = len(stay) < len(self._vehicles)
        self._vehicles = stay
        return gone

    def seat_people(self, n):
        return self._share(n, Seats, lambda v, left: v.board(left))

    def load_goods(self, n):
        return self._share(n, Cargo, lambda v, left: v.load(left))

    def give_power(self, n):
        return self._share(n, Charges, lambda v, left: v.charge(left))

    def who_can(self, what):
        return [v.name() for v in self._able(self.KINDS[what])]

    def _able(self, kind):
        known = {Seats: (Bus, Van), Cargo: (Truck, Van), Charges: (Van,)}
        return [v for v in self._vehicles if isinstance(v, known[kind])]

    def _share(self, left, kind, offer):
        for vehicle in self._able(kind):
            if left == 0:
                break
            left -= offer(vehicle, left)
        return left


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
