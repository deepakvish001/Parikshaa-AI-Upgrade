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
        self._inner, self._tries, self._wait = inner, tries, wait
        self._clock, self._counts = clock, counts

    def call(self, key):
        for number in range(self._tries):
            if number > 0:
                self._clock.sleep(self._wait)
                self._counts.add("retries", 1)
            answer = self._inner.call(key)
            if answer != -1:
                return answer
        self._counts.add("gaveup", 1)
        return -1


class Cache(Service):
    def __init__(self, inner, life, clock, counts):
        self._inner, self._life = inner, life
        self._clock, self._counts = clock, counts
        self._kept = Cache.__dict__.get("shared") or {}
        Cache.shared = self._kept

    def call(self, key):
        old = self._kept.get(key)
        if old and self._clock.now() - old[1] < self._life:
            self._counts.add("hits", 1)
            return old[0]
        self._counts.add("misses", 1)
        answer = self._inner.call(key)
        if answer != -1:
            self._kept[key] = (answer, self._clock.now())
            return answer
        if old:
            self._counts.add("stale", 1)
            return old[0]
        return -1


class Timing(Service):
    def __init__(self, inner, clock, counts):
        self._inner, self._clock, self._counts = inner, clock, counts

    def call(self, key):
        start = self._clock.now()
        answer = self._inner.call(key)
        self._counts.add("calls", 1)
        self._counts.add("ms", self._clock.now() - start)
        return answer


class Client(Service):
    def __init__(self, service, tries, wait, life, clock, counts):
        layer = Retry(service, tries, wait, clock, counts)
        layer = Cache(layer, life, clock, counts)
        self._outermost = Timing(layer, clock, counts)

    def call(self, key):
        return self._outermost.call(key)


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
