class Tariff:
    def cost(self, day, night):
        raise NotImplementedError


class SlabTariff(Tariff):
    def __init__(self, limit, low, high):
        self.limit, self.low, self.high = limit, low, high

    def cost(self, day, night):
        units = day + night
        cheap = min(units, self.limit)
        return cheap * self.low + (units - cheap) * self.high


class FlatTariff(Tariff):
    def __init__(self, fixed, rate):
        self.fixed, self.rate = fixed, rate

    def cost(self, day, night):
        return self.fixed + (day + night) * self.rate


class NightTariff(Tariff):
    def __init__(self, day_rate, night_rate):
        self.day_rate, self.night_rate = day_rate, night_rate

    def cost(self, day, night):
        return day * self.day_rate + night * self.night_rate


class Meter:
    def __init__(self, tariff):
        self._closed = 0
        self._start(tariff)

    def _start(self, tariff):
        self._tariff = tariff
        tariff.day = tariff.night = 0

    @property
    def _day(self):
        return self._tariff.day

    @property
    def _night(self):
        return self._tariff.night

    def use(self, day, night):
        self._tariff.day += day
        self._tariff.night += night

    def switch_to(self, tariff):
        self._closed = self.due()
        self._start(tariff)

    def due(self):
        return self._closed + self._tariff.cost(self._day, self._night)


# ---- The program around your classes. ----
class SolarTariff(Tariff):
    def __init__(self, free, rate):
        self.free, self.rate = free, rate

    def cost(self, day, night):
        return (max(0, day - self.free) + night) * self.rate


def main():
    kinds = {"slab": SlabTariff, "flat": FlatTariff, "night": NightTariff, "solar": SolarTariff}
    tariffs, meters = {}, {}
    for _ in range(int(input())):
        name, who, *a = input().split()
        if name in kinds:
            tariffs[who] = kinds[name](*map(int, a))
        elif name == "meter":
            meters[who] = Meter(tariffs[a[0]])
        elif name == "use":
            meters[who].use(int(a[0]), int(a[1]))
        elif name == "switch":
            meters[who].switch_to(tariffs[a[0]])
        else:
            print(meters[who].due())


main()
