class Tariff:
    def cost(self, day, night):
        raise NotImplementedError


class SlabTariff(Tariff):
    def __init__(self, limit, low, high):
        self.limit, self.low, self.high = limit, low, high


class FlatTariff(Tariff):
    def __init__(self, fixed, rate):
        self.fixed, self.rate = fixed, rate


class NightTariff(Tariff):
    def __init__(self, day_rate, night_rate):
        self.day_rate, self.night_rate = day_rate, night_rate


class Meter:
    def __init__(self, tariff):
        self.tariff = tariff
        self.day = 0
        self.night = 0

    def use(self, day, night):
        self.day += day
        self.night += night

    def switch_to(self, tariff):
        self.tariff = tariff  # TODO: older units must keep the older tariff

    def due(self):
        t = self.tariff
        units = self.day + self.night
        if isinstance(t, SlabTariff):
            if units <= t.limit:
                return units * t.low
            return t.limit * t.low + (units - t.limit) * t.high
        if isinstance(t, FlatTariff):
            return t.fixed + units * t.rate
        if isinstance(t, NightTariff):
            return self.day * t.day_rate + self.night * t.night_rate
        return 0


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
