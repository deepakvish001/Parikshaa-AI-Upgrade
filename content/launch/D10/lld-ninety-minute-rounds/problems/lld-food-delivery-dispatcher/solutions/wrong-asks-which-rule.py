class RiderRule:
    def cost(self, steps, done):
        raise NotImplementedError


class Log:
    def assigned(self, order, rider):
        raise NotImplementedError


class Nearest(RiderRule):
    def cost(self, steps, done):
        return steps


class FewestDone(RiderRule):
    def cost(self, steps, done):
        return done


class Rider:
    def __init__(self, name, x, y):
        self.name = name
        self.place = (x, y)
        self.done = 0
        self.resting = False
        self.order = None

    def is_free(self):
        return self.order is None and not self.resting

    def steps_to(self, place):
        return abs(self.place[0] - place[0]) + abs(self.place[1] - place[1])


class Order:
    def __init__(self, id, start, end):
        self.id, self.start, self.end = id, start, end
        self.state = "waiting"
        self.rider = None

    def close(self, state):
        """Ends the order and returns the rider who had it, if any."""
        rider, self.rider, self.state = self.rider, None, state
        if rider:
            rider.order = None
        return rider


class Dispatcher:
    def __init__(self, rule, log):
        self._rule, self._log = rule, log
        self._riders = {}
        self._orders = {}
        self._waiting = []

    def set_rule(self, rule):
        self._rule = rule

    def add_rider(self, rider, x, y):
        if rider in self._riders:
            return False
        self._riders[rider] = Rider(rider, x, y)
        self._serve(self._riders[rider])
        return True

    def order(self, id, from_x, from_y, to_x, to_y):
        if id in self._orders:
            return "no"
        order = self._orders[id] = Order(id, (from_x, from_y), (to_x, to_y))
        free = [r for r in self._riders.values() if r.is_free()]
        if free:
            self._assign(order, min(free, key=lambda r: r.done if isinstance(self._rule, FewestDone) else r.steps_to(order.start)))
        else:
            self._waiting.append(order)
        return order.state

    def _assign(self, order, rider):
        order.rider, rider.order = rider, order
        order.state = "on:" + rider.name
        self._log.assigned(order.id, rider.name)

    def _serve(self, rider):
        """Every way to become free ends here."""
        if rider.is_free() and self._waiting:
            self._assign(self._waiting.pop(0), rider)

    def delivered(self, id):
        order = self._orders.get(id)
        if order is None or order.rider is None:
            return False
        rider = order.close("done")
        rider.place = order.end
        rider.done += 1
        self._serve(rider)
        return True

    def cancel(self, id):
        order = self._orders.get(id)
        if order is None or order.state in ("done", "cancelled"):
            return False
        rider = order.close("cancelled")
        if rider:
            self._serve(rider)
        else:
            self._waiting.remove(order)
        return True

    def rest(self, rider):
        return self._set_resting(rider, True)

    def back(self, rider):
        return self._set_resting(rider, False)

    def _set_resting(self, name, resting):
        rider = self._riders.get(name)
        if rider is None or rider.resting == resting:
            return False
        rider.resting = resting
        self._serve(rider)
        return True

    def status(self, id):
        return self._orders[id].state if id in self._orders else "unknown"


# ---- The program around your classes. ----
class Mixed(RiderRule):
    def __init__(self, weight):
        self.weight = weight

    def cost(self, steps, done):
        return steps + self.weight * done


class Diary(Log):
    def __init__(self):
        self.entries = []

    def assigned(self, order, rider):
        self.entries.append(f"{order}>{rider}")


def main():
    diary, out = Diary(), []
    desk = Dispatcher(Nearest(), diary)
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "nearest":
            desk.set_rule(Nearest())
        elif name == "fewest":
            desk.set_rule(FewestDone())
        elif name == "mixed":
            desk.set_rule(Mixed(int(a[0])))
        elif name == "log":
            out.append(" ".join(diary.entries) or "-")
            diary.entries = []
        else:
            call = desk.add_rider if name == "rider" else getattr(desk, name)
            answer = call(a[0], *map(int, a[1:]))
            out.append(answer if isinstance(answer, str) else "yes" if answer else "no")
    print("\n".join(out))


main()
