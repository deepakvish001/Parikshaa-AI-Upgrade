SIZES = ("bike", "car", "truck")


class FeeRule:
    def fee(self, size, minutes):
        raise NotImplementedError


class HourlyFee(FeeRule):
    def __init__(self, free_minutes, rates):
        pass  # TODO

    def fee(self, size, minutes):
        return 0


class CarPark:
    def __init__(self, fee_rule):
        pass

    def add_level(self, bikes, cars, trucks):
        return 0

    def close_level(self, level):
        return False

    def open_level(self, level):
        return False

    def set_fee_rule(self, rule):
        pass

    def park(self, plate, size, minute):
        return 0

    def leave(self, ticket, minute):
        return 0

    def where(self, plate):
        return ""

    def free(self, size):
        return 0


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
