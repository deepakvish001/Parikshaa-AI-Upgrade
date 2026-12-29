class Pass:
    def minutes_to_pay(self, start, end):
        raise NotImplementedError

    def stayed(self, start, end):
        raise NotImplementedError


class PeriodPass(Pass):
    def __init__(self, first, last):
        pass  # TODO: a pass for some days

    def minutes_to_pay(self, start, end):
        return end - start

    def stayed(self, start, end):
        pass


class MinutesPass(Pass):
    def __init__(self, minutes):
        pass  # new: a pass with prepaid minutes

    def minutes_to_pay(self, start, end):
        return end - start

    def stayed(self, start, end):
        pass


class CarPark:
    def __init__(self, slots, charging, rate, unit_price):
        self.rate = rate
        self.plates = [None] * (slots + 1)  # slot -> plate, slot 0 is not used
        self.since = [0] * (slots + 1)

    def enter(self, plate, needs_charger, now):
        if plate in self.plates:
            return 0
        for slot in range(1, len(self.plates)):
            if self.plates[slot] is None:
                self.plates[slot] = plate
                self.since[slot] = now
                return slot
        return 0

    def charge(self, plate, units):
        return False  # new

    def set_pass(self, plate, card):
        pass  # new

    def fee(self, plate, now):
        if plate not in self.plates:
            return -1
        slot = self.plates.index(plate)
        minutes = now - self.since[slot]
        hours = minutes // 60
        if minutes % 60 > 0:
            hours += 1
        return hours * self.rate

    def leave(self, plate, now):
        if plate not in self.plates:
            return -1
        slot = self.plates.index(plate)
        minutes = now - self.since[slot]
        hours = minutes // 60
        if minutes % 60 > 0:
            hours += 1
        self.plates[slot] = None
        return hours * self.rate

    def free(self):
        return [slot for slot in range(1, len(self.plates)) if self.plates[slot] is None]


# ---- The program around your classes. ----
class FreeStays(Pass):
    def __init__(self, stays):
        self.left = stays

    def minutes_to_pay(self, start, end):
        return 0 if self.left > 0 else end - start

    def stayed(self, start, end):
        self.left -= 1


def main():
    park = None
    passes = {}
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "park":
            park = CarPark(int(a[0]), [int(x) for x in a[4:]], int(a[1]), int(a[2]))
        elif name == "period":
            passes[a[0]] = PeriodPass(int(a[1]), int(a[2]))
        elif name == "minutes":
            passes[a[0]] = MinutesPass(int(a[1]))
        elif name == "stays":
            passes[a[0]] = FreeStays(int(a[1]))
        elif name == "give":
            park.set_pass(a[0], passes[a[1]])
        elif name == "enter":
            print(park.enter(a[0], a[1] == "electric", int(a[2])))
        elif name == "charge":
            print("yes" if park.charge(a[0], int(a[1])) else "no")
        elif name == "fee":
            print(park.fee(a[0], int(a[1])))
        elif name == "leave":
            print(park.leave(a[0], int(a[1])))
        else:
            print(" ".join(map(str, park.free())) or "-")


main()
