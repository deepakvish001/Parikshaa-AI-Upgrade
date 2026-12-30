def handle(server, left):
    start, slow = server.now(), 0
    for kind, what in server.steps:
        rest = left - (server.now() - start) + slow
        if kind == "work":
            if what > rest:
                return False
            before = server.now()
            server.work(what)
            slow += server.now() - before - what
        else:
            given = rest - 2 * server.hop
            if given < 1:
                return False
            if not server.call(what, given):
                return False
    return server.now() - start <= left


# ---- The program around your function. ----
class World:
    def __init__(self, hop):
        self.hop, self.time, self.servers, self.seen = hop, 0, {}, []


class Server:
    def __init__(self, world, clock, lag, steps):
        self._world, self._clock, self._lag = world, clock, lag
        self.hop, self.steps = world.hop, steps

    def now(self):
        return self._world.time + self._clock

    def work(self, need):
        self._world.time += need + self._lag

    def call(self, name, given):
        world = self._world
        world.time += world.hop
        world.seen.append(f"{name}:{given}")
        answer = handle(world.servers[name], given)
        world.time += world.hop
        return answer


def main():
    q = int(input())
    world = World(int(input()))
    for _ in range(q - 1):
        kind, *words = input().split()
        if kind == "server":
            name, clock, lag, *steps = words
            pairs = [("work", int(s)) if s.isdigit() else ("call", s) for s in steps]
            world.servers[name] = Server(world, int(clock), int(lag), pairs)
        else:
            left, name = int(words[0]), words[1]
            begin, world.seen = world.time, [f"{name}:{left}"]
            answer = handle(world.servers[name], left)
            print("ok" if answer else "late", world.time - begin, *world.seen)


main()
