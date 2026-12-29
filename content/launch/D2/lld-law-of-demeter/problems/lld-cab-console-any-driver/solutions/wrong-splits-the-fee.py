class Driver:
    def pay(self, amount):
        raise NotImplementedError

    def left(self):
        raise NotImplementedError


class CardDriver(Driver):
    def __init__(self, card, cash):
        self._card, self._cash = card, cash

    def pay(self, amount):
        if self._card >= amount:
            self._card -= amount
            return True
        if self._card + self._cash >= amount:
            self._cash -= amount - self._card
            self._card = 0
            return True
        return False

    def left(self):
        return self._card + self._cash


class Console:
    def __init__(self):
        self._collected = 0
        self._refused = 0

    def collect(self, driver, amount):
        paid = driver.pay(amount)
        if paid:
            self._collected += amount
        else:
            self._refused += 1
        return paid

    def collected(self):
        return self._collected

    def refused(self):
        return self._refused


# ---- The program around your classes. ----
class FleetDriver(Driver):
    def __init__(self, account):
        self.account, self.asked = account, 0

    def pay(self, amount):
        self.asked += 1
        if self.account < amount:
            return False
        self.account -= amount
        return True

    def left(self):
        return self.account


def main():
    console, drivers = Console(), {}
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "driver":
            drivers[a[0]] = CardDriver(int(a[1]), int(a[2]))
        elif name == "fleet":
            drivers[a[0]] = FleetDriver(int(a[1]))
        elif name == "fee":
            print("paid" if console.collect(drivers[a[0]], int(a[1])) else "refused")
        elif name == "left":
            print(drivers[a[0]].left())
        elif name == "asked":
            print(drivers[a[0]].asked)
        else:
            print(console.collected() if name == "collected" else console.refused())


main()
