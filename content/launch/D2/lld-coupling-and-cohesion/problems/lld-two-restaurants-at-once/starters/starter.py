class Till:
    def charge(self, table, rupees):
        raise NotImplementedError


class Shared:
    prices = {}
    waiting = []
    dues = {}
    cash = 0


class Menu:
    # TODO: give every object its own data, and let Shared go
    def set_price(self, dish, rupees):
        Shared.prices[dish] = rupees

    def remove(self, dish):
        return Shared.prices.pop(dish, None) is not None

    def price(self, dish):
        return Shared.prices.get(dish, -1)


class Cashier(Till):
    def charge(self, table, rupees):
        Shared.dues[table] = Shared.dues.get(table, 0) + rupees

    def due(self, table):
        return Shared.dues.get(table, 0)

    def pay(self, table):
        rupees = Shared.dues.pop(table, 0)
        Shared.cash += rupees
        return rupees

    def cash(self):
        return Shared.cash


class Kitchen:
    def __init__(self, menu, till, size):
        self.size = size

    def order(self, table, dish):
        if dish not in Shared.prices:
            return "unknown"
        if len(Shared.waiting) >= self.size:
            return "full"
        Shared.waiting.append((table, dish, Shared.prices[dish]))
        return "ok"

    def cook_next(self):
        if not Shared.waiting:
            return "-"
        table, dish, rupees = Shared.waiting.pop(0)
        Shared.dues[table] = Shared.dues.get(table, 0) + rupees
        return f"{table} {dish}"

    def cancel(self, table):
        before = len(Shared.waiting)
        Shared.waiting = [w for w in Shared.waiting if w[0] != table]
        return before - len(Shared.waiting)

    def waiting(self):
        return len(Shared.waiting)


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
