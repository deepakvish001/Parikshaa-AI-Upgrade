class Screen:
    def show(self, text):
        raise NotImplementedError


class Kitchen:
    def __init__(self, screen):
        self._screen = screen
        self._dishes = {}
        self._last = 0

    def order(self, dish):
        self._last += 1
        self._dishes[self._last] = dish
        self._screen.show(f"new {self._last} {dish}")
        return self._last

    def ready(self, number):
        if number not in self._dishes:
            return "none"
        self._told = getattr(self, "_told", set())
        if number not in self._told:
            self._told.add(number)
            if not self._screen.show(f"ready {number} {self._dishes[number]}"):
                return "waiting"
        self._close(number)
        return "served"

    def cancel(self, number):
        if number not in self._dishes:
            return "none"
        self._screen.show(f"cancel {number} {self._dishes[number]}")
        self._close(number)
        return "cancelled"

    def open_orders(self):
        return sorted(self._dishes)

    def _close(self, number):
        del self._dishes[number]
        if not self._dishes:
            self._screen.show("all clear")


# ---- The program around your classes. ----
class WallScreen(Screen):
    def __init__(self, name):
        self.name, self.watched = name, True

    def show(self, text):
        print(f"[{self.name}] {text}")
        return self.watched


def main():
    screens, kitchens = {}, {}
    for _ in range(int(input())):
        command, name, *a = input().split()
        if command == "kitchen":
            screens[name] = WallScreen(name)
            kitchens[name] = Kitchen(screens[name])
        elif command == "look":
            screens[name].watched = a[0] == "yes"
        elif command == "order":
            print(kitchens[name].order(a[0]))
        elif command == "ready":
            print(kitchens[name].ready(int(a[0])))
        elif command == "cancel":
            print(kitchens[name].cancel(int(a[0])))
        else:
            print(" ".join(map(str, kitchens[name].open_orders())) or "-")


main()
