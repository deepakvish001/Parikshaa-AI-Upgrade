SIZES = ("bike", "car", "truck")


class FeeRule:
    def fee(self, size, minutes):
        raise NotImplementedError


class HourlyFee(FeeRule):
    def __init__(self, free_minutes, rates):
        self._free = free_minutes
        self._rates = dict(rates)

    def fee(self, size, minutes):
        if minutes <= self._free:
            return 0
        return self._rates[size] * ((minutes + 59) // 60)


class Level:
    def __init__(self, number, spots):
        self.number = number
        self.free = dict(zip(SIZES, spots))
        self.open = True


class Ticket:
    def __init__(self, plate, size, level, spot, minute, rule):
        self.plate, self.size = plate, size
        self.level, self.spot = level, spot
        self.minute, self.rule = minute, rule


class CarPark:
    def __init__(self, fee_rule):
        self._rule = fee_rule
        self._levels = []
        self._last = 0
        self._tickets = {}
        self._by_plate = {}

    def add_level(self, bikes, cars, trucks):
        self._levels.append(Level(len(self._levels) + 1, (bikes, cars, trucks)))
        return len(self._levels)

    def _set_open(self, level, is_open):
        if level > len(self._levels) or self._levels[level - 1].open == is_open:
            return False
        self._levels[level - 1].open = is_open
        return True

    def close_level(self, level):
        return self._set_open(level, False)

    def open_level(self, level):
        return self._set_open(level, True)

    def set_fee_rule(self, rule):
        self._rule = rule

    def _find(self, size):
        for spot in SIZES[SIZES.index(size):]:
            for level in self._levels:
                if level.open and level.free[spot] > 0:
                    return level, spot
        return None

    def park(self, plate, size, minute):
        found = None if plate in self._by_plate else self._find(size)
        if not found:
            return 0
        level, spot = found
        level.free[spot] -= 1
        self._last += 1
        ticket = Ticket(plate, size, level, spot, minute, self._rule)
        self._tickets[self._last] = self._by_plate[plate] = ticket
        return self._last

    def leave(self, ticket, minute):
        if ticket not in self._tickets:
            return -1
        t = self._tickets.pop(ticket)
        del self._by_plate[t.plate]
        t.level.free[t.spot] += 1
        return self._rule.fee(t.size, minute - t.minute)

    def where(self, plate):
        t = self._by_plate.get(plate)
        return f"{t.level.number} {t.spot}" if t else "none"

    def free(self, size):
        return sum(level.free[size] for level in self._levels if level.open)


# ---- The program around your classes. ----
class FlatFee(FeeRule):
    def __init__(self, amount):
        self.amount = amount

    def fee(self, size, minutes):
        return self.amount


def main():
    rates = {"bike": 10, "car": 20, "truck": 50}
    parks, cp = {}, None
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "at":
            if a[0] not in parks:
                parks[a[0]] = CarPark(HourlyFee(0, rates))
            cp = parks[a[0]]
        elif name == "rates":
            for size, rate in zip(SIZES, a):
                rates[size] = int(rate)
        elif name == "hourly":
            cp.set_fee_rule(HourlyFee(int(a[0]), rates))
        elif name == "flat":
            cp.set_fee_rule(FlatFee(int(a[0])))
        elif name == "level":
            print(cp.add_level(*map(int, a)))
        elif name == "close":
            print("yes" if cp.close_level(int(a[0])) else "no")
        elif name == "open":
            print("yes" if cp.open_level(int(a[0])) else "no")
        elif name == "park":
            print(cp.park(a[0], a[1], int(a[2])))
        elif name == "leave":
            print(cp.leave(int(a[0]), int(a[1])))
        elif name == "where":
            print(cp.where(a[0]))
        else:
            print(cp.free(a[0]))


main()
