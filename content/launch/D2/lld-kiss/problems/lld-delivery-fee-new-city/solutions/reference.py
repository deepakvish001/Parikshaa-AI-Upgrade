class City:
    def __init__(self, base, per_km, max_km, free_from):
        self.base, self.per_km = base, per_km
        self.max_km, self.free_from = max_km, free_from


class DeliveryDesk:
    LEAST_ORDER = 99

    def __init__(self):
        self._cities = {"pune": City(20, 5, 12, 500), "nashik": City(15, 4, 8, 400)}

    def open_city(self, name, base, per_km, max_km, free_from):
        if name in self._cities:
            return False
        self._cities[name] = City(base, per_km, max_km, free_from)
        return True

    def fee(self, city, total, km):
        rates = self._cities.get(city)
        if rates is None or total < self.LEAST_ORDER:
            return -1
        if km > rates.max_km:
            return -1
        if total >= rates.free_from:
            return 0
        return rates.base + rates.per_km * km


# ---- The program around your classes. ----
def main():
    desks = {"1": DeliveryDesk(), "2": DeliveryDesk()}
    for _ in range(int(input())):
        command, number, city, *rest = input().split()
        desk = desks[number]
        a = [int(x) for x in rest]
        if command == "open":
            print("opened" if desk.open_city(city, *a) else "refused")
        else:
            print(desk.fee(city, a[0], a[1]))


main()
