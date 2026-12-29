class Zoned:
    def zone(self):
        raise NotImplementedError


class City(Zoned):
    def __init__(self, zone):
        self._zone = zone

    def set_zone(self, zone):
        self._zone = zone

    def zone(self):
        return self._zone


class CityHome(Zoned):
    def __init__(self, city):
        self.city = city

    def zone(self):
        return 0  # TODO


class Customer(Zoned):
    def __init__(self):
        self.home = None

    def move_to(self, home):
        self.home = home

    def zone(self):
        return 0


class Order:
    def __init__(self, buyer, price):
        self._buyer, self._price = buyer, price

    def zone(self):
        if not isinstance(self._buyer, Customer):
            return 0
        if not isinstance(self._buyer.home, CityHome):
            return 0
        return self._buyer.home.city.zone()

    def fee(self):
        zone = self.zone()
        if zone == 0:
            return -1
        return 0 if self._price >= 1000 and zone <= 2 else 30 * zone

    def ship(self):
        return False


# ---- The program around your classes. ----
class Village(Zoned):
    def __init__(self, zone):
        self.number = zone

    def zone(self):
        return self.number


class Counter(Zoned):
    def zone(self):
        return 1


def main():
    cities, customers, orders = {}, {}, {}
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "city":
            cities[a[0]] = City(int(a[1]))
        elif name == "rezone":
            cities[a[0]].set_zone(int(a[1]))
        elif name == "customer":
            customers[a[0]] = Customer()
        elif name == "home":
            customers[a[0]].move_to(CityHome(cities[a[1]]))
        elif name == "village":
            customers[a[0]].move_to(Village(int(a[1])))
        elif name == "order":
            orders[a[0]] = Order(customers[a[1]], int(a[2]))
        elif name == "counter":
            orders[a[0]] = Order(Counter(), int(a[1]))
        elif name == "ask":
            print(orders[a[0]].zone(), orders[a[0]].fee())
        else:
            print("yes" if orders[a[0]].ship() else "no")


main()
