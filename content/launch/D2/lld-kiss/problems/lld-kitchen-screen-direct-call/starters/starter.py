class Screen:
    def show(self, text):
        raise NotImplementedError


class Event:
    def __init__(self, topic, text):
        self.topic, self.text = topic, text


class EventBus:
    def __init__(self):
        self.listeners = {}
        self.queue = []
        self.busy = False

    def subscribe(self, topic, listener):
        self.listeners.setdefault(topic, []).append(listener)

    def publish(self, event):
        self.queue.append(event)
        if self.busy:
            return
        self.busy = True
        while self.queue:
            event = self.queue.pop(0)
            for listener in self.listeners.get(event.topic, []):
                listener(event)
        self.busy = False


class Kitchen:
    TOPICS = ["order.new", "order.ready", "order.cancel", "kitchen.clear"]

    def __init__(self, screen):
        self.bus = EventBus()
        for topic in self.TOPICS:
            self.bus.subscribe(topic, lambda event: screen.show(event.text))
        self.dishes = {}
        self.last = 0

    def order(self, dish):
        self.last += 1
        self.dishes[self.last] = dish
        self.bus.publish(Event("order.new", f"new {self.last} {dish}"))
        return self.last

    def ready(self, number):
        if number not in self.dishes:
            return "none"
        dish = self.dishes.pop(number)
        self.bus.publish(Event("order.ready", f"ready {number} {dish}"))
        if not self.dishes:
            self.bus.publish(Event("kitchen.clear", "all clear"))
        return "served"  # TODO: the screen may answer false

    def cancel(self, number):
        if number not in self.dishes:
            return "none"
        dish = self.dishes.pop(number)
        self.bus.publish(Event("order.cancel", f"cancel {number} {dish}"))
        if not self.dishes:
            self.bus.publish(Event("kitchen.clear", "all clear"))
        return "cancelled"

    def open_orders(self):
        return sorted(self.dishes)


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
