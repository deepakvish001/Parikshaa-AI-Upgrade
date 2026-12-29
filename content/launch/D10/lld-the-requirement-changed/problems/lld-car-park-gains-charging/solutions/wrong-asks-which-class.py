class Pass:
    def minutes_to_pay(self, start, end):
        raise NotImplementedError

    def stayed(self, start, end):
        raise NotImplementedError


class PeriodPass(Pass):
    def __init__(self, first, last):
        self._first, self._last = first, last

    def minutes_to_pay(self, start, end):
        free = max(0, min(end, self._last) - max(start, self._first))
        return end - start - free

    def stayed(self, start, end):
        pass


class MinutesPass(Pass):
    def __init__(self, minutes):
        self._left = minutes

    def minutes_to_pay(self, start, end):
        return max(0, end - start - self._left)

    def stayed(self, start, end):
        self._left = max(0, self._left - (end - start))


class Stay:
    def __init__(self, slot, since):
        self.slot, self.since, self.units = slot, since, 0


class CarPark:
    def __init__(self, slots, charging, rate, unit_price):
        self._slots = range(1, slots + 1)
        self._charging = set(charging)
        self._rate, self._unit_price = rate, unit_price
        self._stays = {}  # plate -> Stay
        self._passes = {}  # plate -> Pass

    def enter(self, plate, needs_charger, now):
        if plate in self._stays:
            return 0
        free = self.free()
        choices = [s for s in free if s in self._charging]
        if not needs_charger:
            choices = [s for s in free if s not in self._charging] + choices
        if not choices:
            return 0
        self._stays[plate] = Stay(choices[0], now)
        return choices[0]

    def charge(self, plate, units):
        stay = self._stays.get(plate)
        if stay is None or stay.slot not in self._charging:
            return False
        stay.units += units
        return True

    def set_pass(self, plate, card):
        self._passes[plate] = card

    def fee(self, plate, now):
        stay = self._stays.get(plate)
        if stay is None:
            return -1
        card = self._passes.get(plate)
        known = isinstance(card, (PeriodPass, MinutesPass))
        minutes = card.minutes_to_pay(stay.since, now) if known else now - stay.since
        return (minutes + 59) // 60 * self._rate + stay.units * self._unit_price

    def leave(self, plate, now):
        fee = self.fee(plate, now)
        stay = self._stays.pop(plate, None)
        if stay and plate in self._passes:
            self._passes[plate].stayed(stay.since, now)
        return fee

    def free(self):
        taken = {stay.slot for stay in self._stays.values()}
        return [slot for slot in self._slots if slot not in taken]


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
