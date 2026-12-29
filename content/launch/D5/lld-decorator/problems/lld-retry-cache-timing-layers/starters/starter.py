class Service:
    def call(self, key):
        raise NotImplementedError


class Clock:
    def __init__(self):
        self._time = 0

    def now(self):
        return self._time

    def sleep(self, ms):
        self._time += ms


class Counts:
    def __init__(self):
        self._numbers = {}

    def add(self, name, amount):
        self._numbers[name] = self.get(name) + amount

    def get(self, name):
        return self._numbers.get(name, 0)


class Retry(Service):
    def __init__(self, inner, tries, wait, clock, counts):
        pass  # TODO

    def call(self, key):
        return 0


class Cache(Service):
    def __init__(self, inner, life, clock, counts):
        pass

    def call(self, key):
        return 0


class Timing(Service):
    def __init__(self, inner, clock, counts):
        pass

    def call(self, key):
        return 0


class Client(Service):
    def __init__(self, service, tries, wait, life, clock, counts):
        pass

    def call(self, key):
        return 0


# ---- The program around your classes. ----
class Remote(Service):
    def __init__(self, clock):
        self.clock, self.values = clock, {}
        self.slow = self.failing = self.visits = 0

    def call(self, key):
        self.visits += 1
        self.clock.sleep(self.slow)
        if self.failing > 0:
            self.failing -= 1
            return -1
        return self.values.get(key, -1)


def stacked(service, order, tries, wait, life, clock, counts):
    for letter in order:
        if letter == "r":
            service = Retry(service, tries, wait, clock, counts)
        elif letter == "c":
            service = Cache(service, life, clock, counts)
        else:
            service = Timing(service, clock, counts)
    return service


def main():
    clock = Clock()
    remote = Remote(clock)
    made = {}
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "set":
            remote.values[a[0]] = int(a[1])
        elif name == "slow":
            remote.slow = int(a[0])
        elif name == "fail":
            remote.failing = int(a[0])
        elif name == "pass":
            clock.sleep(int(a[0]))
        elif name == "client":
            counts = Counts()
            made[a[0]] = (Client(remote, int(a[1]), int(a[2]), int(a[3]), clock, counts), counts)
        elif name == "stack":
            counts = Counts()
            made[a[0]] = (stacked(remote, a[1], int(a[2]), int(a[3]), int(a[4]), clock, counts), counts)
        elif name == "ask":
            print(made[a[0]][0].call(a[1]))
        elif name == "counts":
            counts = made[a[0]][1]
            print(*[counts.get(n) for n in "calls hits misses stale retries gaveup ms".split()])
        else:
            print(remote.visits)


main()
