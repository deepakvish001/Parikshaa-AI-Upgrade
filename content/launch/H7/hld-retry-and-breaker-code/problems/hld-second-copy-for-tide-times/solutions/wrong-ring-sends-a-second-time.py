import heapq


class Hedger:
    def __init__(self, port):
        self.port = port
        self.out = {}         # open question -> the copies that have not answered
        self.second = set()   # open questions whose copy 2 was sent

    def ask(self, name):
        self.out[name] = {1}
        self.port.send(name, 1)

    def send_second(self, name):
        if name not in self.second:
            self.second.add(name)
            self.out[name].add(2)
            self.port.send(name, 2)

    def ring(self, name):
        if name in self.out:
            self.second.discard(name)
            self.send_second(name)

    def answer(self, name, copy, height):
        if name not in self.out:
            return
        self.out[name].discard(copy)
        if height is None:
            self.send_second(name)
            if self.out[name]:
                return
        for other in self.out[name]:
            self.port.cancel(name, other)
        del self.out[name]
        self.second.discard(name)
        self.port.finish(name, height)


# ---- The program around your class. ----
class Port:
    """The network and the clock. An event is (time, line, kind); kind 0 asks, 1 and 2 answer, 3 rings."""

    def __init__(self, delay, rows):
        self.delay, self.rows, self.time = delay, rows, 0
        self.line = {row[0]: i for i, row in enumerate(rows)}
        self.events = [(int(row[1]), i, 0) for i, row in enumerate(rows)]
        self.events += [(int(row[1]) + delay, i, 3) for i, row in enumerate(rows)]
        self.stopped = {}
        self.log = []
        heapq.heapify(self.events)

    def write(self, *words):
        self.log.append(" ".join(str(w) for w in (self.time, *words)))

    def send(self, name, copy):
        self.write(name, "send", copy)
        i = self.line[name]
        heapq.heappush(self.events, (self.time + int(self.rows[i][2 * copy]), i, copy))

    def cancel(self, name, copy):
        self.write(name, "cancel", copy)
        self.stopped[(self.line[name], copy)] = self.time

    def finish(self, name, height):
        self.write(name, *(["failed"] if height is None else ["done", height]))

    def run(self, hedger):
        while self.events:
            self.time, i, kind = heapq.heappop(self.events)
            row = self.rows[i]
            if kind == 0:
                hedger.ask(row[0])
            elif kind == 3:
                hedger.ring(row[0])
            elif self.time <= self.stopped.get((i, kind), self.time):
                reply = row[2 * kind + 1]
                hedger.answer(row[0], kind, None if reply == "bad" else int(reply))


def main():
    q = int(input())
    delay = int(input())
    port = Port(delay, [input().split() for _ in range(q - 1)])
    port.run(Hedger(port))
    print("\n".join(port.log))


main()
