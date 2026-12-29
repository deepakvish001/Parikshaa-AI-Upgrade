class LiftView:
    def __init__(self, id, floor, stops):
        self.id, self.floor, self.stops = id, floor, stops


class Dispatcher:
    def choose(self, floor, views):
        raise NotImplementedError


class NearestLift(Dispatcher):
    def choose(self, floor, views):
        return min(views, key=lambda v: (abs(v.floor - floor), v.id)).id


class LeastBusy(Dispatcher):
    def choose(self, floor, views):
        return min(views, key=lambda v: (len(v.stops), abs(v.floor - floor), v.id)).id


class Car:
    def __init__(self, id):
        self.id, self.floor, self.stops, self.in_service = id, 0, [], True

    def view(self):
        return LiftView(self.id, self.floor, list(self.stops))

    def tick(self):
        """Moves one floor; true if a stop was done."""
        if not self.stops:
            return False
        goal = self.stops[0]
        self.floor += (goal > self.floor) - (goal < self.floor)
        if self.floor != goal:
            return False
        self.stops.pop(0)
        return True


class LiftBank:
    def __init__(self, count, top, dispatcher):
        self._cars = [Car(i + 1) for i in range(count)]
        self._top = top
        self._dispatcher = dispatcher

    def set_dispatcher(self, dispatcher):
        self._dispatcher = dispatcher

    def call(self, floor):
        if not 0 <= floor <= self._top:
            return 0
        for car in self._cars:
            if floor in car.stops:
                return car.id
        views = self.views()
        if not views:
            return 0
        known = isinstance(self._dispatcher, (NearestLift, LeastBusy))
        rule = self._dispatcher if known else NearestLift()
        car = self._in_service(rule.choose(floor, views))
        if car is None:
            return 0
        car.stops.append(floor)
        return car.id

    def tick(self):
        return [car.id for car in self._cars if car.tick()]

    def take_out(self, id):
        car = self._in_service(id)
        if car is None:
            return []
        stops, car.stops, car.in_service = car.stops, [], False
        return [self.call(floor) for floor in stops]

    def put_back(self, id):
        if not 1 <= id <= len(self._cars) or self._in_service(id):
            return False
        self._cars[id - 1].in_service = True
        return True

    def views(self):
        return [car.view() for car in self._cars if car.in_service]

    def _in_service(self, id):
        return next((car for car in self._cars if car.id == id and car.in_service), None)


# ---- The program around your classes. ----
class Turns(Dispatcher):
    def __init__(self):
        self.last = 0

    def choose(self, floor, views):
        later = [v.id for v in views if v.id > self.last]
        self.last = later[0] if later else views[0].id
        return self.last


class Last(Dispatcher):
    def choose(self, floor, views):
        id = views[-1].id
        for v in views:
            v.stops.clear()
        views.clear()
        return id


class Fixed(Dispatcher):
    def __init__(self, id):
        self.id = id

    def choose(self, floor, views):
        return self.id


def main():
    rules = {"nearest": NearestLift, "busy": LeastBusy, "turns": Turns, "last": Last, "fixed": Fixed}
    bank = None
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "bank":
            bank = LiftBank(int(a[0]), int(a[1]), NearestLift())
        elif name == "rule":
            bank.set_dispatcher(rules[a[0]](*map(int, a[1:])))
        elif name == "call":
            print(bank.call(int(a[0])))
        elif name == "tick":
            print(*[id for _ in range(int(a[0])) for id in bank.tick()] or ["-"])
        elif name == "out":
            print(*bank.take_out(int(a[0])) or ["-"])
        elif name == "back":
            print("yes" if bank.put_back(int(a[0])) else "no")
        else:
            views = bank.views()
            print(*[f"{v.id}@{v.floor}:{','.join(map(str, v.stops)) or '-'}" for v in views] or ["-"])
            for v in views:
                v.stops.clear()
            views.clear()


main()
