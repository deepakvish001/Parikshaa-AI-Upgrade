class Ticket:
    def __init__(self, id, topic, weight):
        self.id, self.topic, self.weight = id, topic, weight


class Clock:
    def hour(self):
        raise NotImplementedError


class Desk:
    def name(self):
        raise NotImplementedError

    def offer(self, ticket):
        raise NotImplementedError

    def finish(self, id):
        raise NotImplementedError


class Agent(Desk):
    def __init__(self, name, topics, start, end, limit, clock):
        self._name = name
        self._topics = set(topics)
        self._start, self._end = start, end
        self._limit = limit
        self._clock = clock
        self._open = {}

    def name(self):
        return self._name

    def _at_work(self):
        hour = self._clock.hour()
        if self._start < self._end:
            return self._start <= hour < self._end
        return hour >= self._start or hour < self._end

    def offer(self, ticket):
        if ticket.topic not in self._topics or not self._at_work():
            return False
        if self.load() + ticket.weight > self._limit:
            return False
        self._open[ticket.id] = ticket.weight
        return True

    def finish(self, id):
        return self._open.pop(id, None) is not None

    def load(self):
        return sum(self._open.values())


class Waiting(Desk):
    def __init__(self, name):
        self._name = name
        self._open = {}

    def name(self):
        return self._name

    def offer(self, ticket):
        self._open[ticket.id] = ticket
        return True

    def finish(self, id):
        return self._open.pop(id, None) is not None

    def ids(self):
        return list(self._open)

    def tickets(self):
        return list(self._open.values())


class Router:
    def __init__(self, waiting):
        self._waiting = waiting
        self._desks = []
        self._holder = {}

    def add(self, desk):
        self._desks.append(desk)

    def _place(self, ticket):
        for desk in self._desks:
            if isinstance(desk, Agent) and desk.offer(ticket):
                self._holder[ticket.id] = desk
                return True
        return False

    def route(self, ticket):
        if ticket.id in self._holder:
            return "again"
        if not self._place(ticket):
            self._waiting.offer(ticket)
            self._holder[ticket.id] = self._waiting
        return self._holder[ticket.id].name()

    def close(self, id):
        desk = self._holder.pop(id, None)
        if desk is None:
            return "none"
        desk.finish(id)
        return desk.name()

    def retry(self):
        taken = []
        for ticket in self._waiting.tickets():
            if self._place(ticket):
                self._waiting.finish(ticket.id)
                taken.append(ticket.id)
        return taken


# ---- The program around your classes. ----
class WallClock(Clock):
    now = 9

    def hour(self):
        return self.now


class Robot(Desk):
    def __init__(self, name, n):
        self.own, self.n, self.open, self.offers = name, n, set(), []

    def name(self):
        return self.own

    def offer(self, ticket):
        self.offers.append(ticket.id)
        if ticket.weight > 1 or len(self.open) >= self.n:
            return False
        self.open.add(ticket.id)
        return True

    def finish(self, id):
        held = id in self.open
        self.open.discard(id)
        return held


def main():
    clock, rest = WallClock(), Waiting("rest")
    router, desks, topics = Router(rest), {}, []
    show = lambda ids: print(" ".join(ids) or "-")
    for _ in range(int(input())):
        word, *a = input().split()
        if word == "agent":
            topics.clear()
            topics.extend(a[4:])
            desks[a[0]] = Agent(a[0], topics, int(a[1]), int(a[2]), int(a[3]), clock)
            router.add(desks[a[0]])
        elif word == "robot":
            desks[a[0]] = Robot(a[0], int(a[1]))
            router.add(desks[a[0]])
        elif word == "time":
            clock.now = int(a[0])
        elif word == "route":
            print(router.route(Ticket(a[0], a[1], int(a[2]))))
        elif word == "close":
            print(router.close(a[0]))
        elif word == "retry":
            show(router.retry())
        elif word == "waiting":
            show(rest.ids())
        elif word == "load":
            print(desks[a[0]].load())
        else:
            show(desks[a[0]].offers)
            desks[a[0]].offers = []


main()
