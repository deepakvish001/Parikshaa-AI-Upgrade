class Till:
    def charge(self, table, rupees):
        raise NotImplementedError


class Menu:
    def __init__(self):
        self._prices = {}

    def set_price(self, dish, rupees):
        self._prices[dish] = rupees

    def remove(self, dish):
        return self._prices.pop(dish, None) is not None

    def price(self, dish):
        return self._prices.get(dish, -1)


class Cashier(Till):
    def __init__(self):
        self._dues = {}
        self._cash = 0

    def charge(self, table, rupees):
        self._dues[table] = self.due(table) + rupees

    def due(self, table):
        return self._dues.get(table, 0)

    def pay(self, table):
        rupees = self._dues.pop(table, 0)
        self._cash += rupees
        return rupees

    def cash(self):
        return self._cash


class Kitchen:
    def __init__(self, menu, till, size):
        self._menu = Menu()
        self._menu._prices = dict(menu._prices)
        self._till = till
        self._size = size
        self._waiting = []

    def order(self, table, dish):
        rupees = self._menu.price(dish)
        if rupees < 0:
            return "unknown"
        if len(self._waiting) >= self._size:
            return "full"
        self._waiting.append((table, dish, rupees))
        return "ok"

    def cook_next(self):
        if not self._waiting:
            return "-"
        table, dish, rupees = self._waiting.pop(0)
        self._till.charge(table, rupees)
        return f"{table} {dish}"

    def cancel(self, table):
        before = len(self._waiting)
        self._waiting = [w for w in self._waiting if w[0] != table]
        return before - len(self._waiting)

    def waiting(self):
        return len(self._waiting)


# ---- The program around your classes. ----
class Diary(Till):
    def __init__(self, name):
        self.name = name

    def charge(self, table, rupees):
        print(f"{self.name}: {table} {rupees}")


def main():
    menus, tills, kitchens = {}, {}, {}
    for _ in range(int(input())):
        kind, name, *a = input().split()
        if kind == "menu":
            menus[name] = Menu()
        elif kind == "cashier":
            tills[name] = Cashier()
        elif kind == "diary":
            tills[name] = Diary(name)
        elif kind == "kitchen":
            kitchens[name] = Kitchen(menus[a[0]], tills[a[1]], int(a[2]))
        elif kind == "price":
            menus[name].set_price(a[0], int(a[1]))
        elif kind == "remove":
            print("ok" if menus[name].remove(a[0]) else "unknown")
        elif kind == "ask":
            print(menus[name].price(a[0]))
        elif kind == "order":
            print(kitchens[name].order(int(a[0]), a[1]))
        elif kind == "cook":
            print(kitchens[name].cook_next())
        elif kind == "cancel":
            print(kitchens[name].cancel(int(a[0])))
        elif kind == "waiting":
            print(kitchens[name].waiting())
        elif kind == "due":
            print(tills[name].due(int(a[0])))
        elif kind == "pay":
            print(tills[name].pay(int(a[0])))
        else:
            print(tills[name].cash())


main()
