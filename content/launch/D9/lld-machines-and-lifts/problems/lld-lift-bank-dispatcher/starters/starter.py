class LiftView:
    def __init__(self, id, floor, stops):
        self.id, self.floor, self.stops = id, floor, stops


class Dispatcher:
    def choose(self, floor, views):
        raise NotImplementedError


class NearestLift(Dispatcher):
    def choose(self, floor, views):
        return 0  # TODO


class LeastBusy(Dispatcher):
    def choose(self, floor, views):
        return 0


class LiftBank:
    def __init__(self, count, top, dispatcher):
        pass

    def set_dispatcher(self, dispatcher):
        pass

    def call(self, floor):
        return 0

    def tick(self):
        return []

    def take_out(self, id):
        return []

    def put_back(self, id):
        return False

    def views(self):
        return []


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
