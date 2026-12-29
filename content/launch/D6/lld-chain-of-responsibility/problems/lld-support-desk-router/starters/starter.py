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
        pass  # TODO

    def name(self):
        return ""

    def offer(self, ticket):
        return False

    def finish(self, id):
        return False

    def load(self):
        return 0


class Waiting(Desk):
    def __init__(self, name):
        pass

    def name(self):
        return ""

    def offer(self, ticket):
        return False

    def finish(self, id):
        return False

    def ids(self):
        return []


class Router:
    def __init__(self, waiting):
        pass

    def add(self, desk):
        pass

    def route(self, ticket):
        return ""

    def close(self, id):
        return ""

    def retry(self):
        return []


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
