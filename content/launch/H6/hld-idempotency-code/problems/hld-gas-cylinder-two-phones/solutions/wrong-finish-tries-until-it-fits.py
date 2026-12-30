class Desk:
    # The value of a key is [n, since, answer]; since is -1 when the last run has failed.
    def __init__(self, store, lease):
        self.store, self.lease = store, lease

    def begin(self, now, key):
        while True:
            old = self.store.get(key)
            n, since, answer = old or [0, -1, None]
            if answer is not None:
                return ("done", answer)
            if since >= 0 and now - since < self.lease:
                return ("wait", 0)
            if self.store.swap(key, old, [n + 1, now, None]):
                return ("run", n + 1)

    def finish(self, key, n, answer):
        old = self.store.get(key)
        if old[0] != n:
            return False
        while not self.store.swap(key, old, [n, -1, answer]):
            old = self.store.get(key)
        return True


# ---- The program around your class. ----
import json


class Store:
    def __init__(self):
        self.values, self.meanwhile = {}, None

    def get(self, key):
        return json.loads(self.values.get(key, "null"))

    def swap(self, key, old, new):
        self.other_server()
        if self.values.get(key, "null") != json.dumps(old):
            return False
        self.values[key] = json.dumps(new)
        return True

    def other_server(self):
        act, self.meanwhile = self.meanwhile, None
        if act:
            act()


def main():
    q = int(input())
    servers, lease = [int(x) for x in input().split()]
    store = Store()
    desks = [Desk(store, lease) for _ in range(servers + 1)]
    owner = {}

    def begin(now, key, server, lines):
        word, value = desks[int(server)].begin(now, key)
        if word == "run":
            owner[(key, value)] = desks[int(server)]
        lines.append(f"{server} {word}" + ("" if word == "wait" else f" {value}"))

    for _ in range(q - 1):
        w = input().split()
        now, key, first, second = int(w[1]), w[2], [], []
        if w[0] in ("race", "late"):
            store.meanwhile = lambda: begin(now, key, w[-1], second)
        if w[0] in ("begin", "race"):
            begin(now, key, w[3], first)
        else:
            desk = owner.pop((key, int(w[3])), None)
            if desk is None:
                store.meanwhile = None
                continue
            kept = desk.finish(key, int(w[3]), None if w[4] == "fail" else w[4])
            first.append("kept" if kept else "too late")
        store.other_server()
        print("\n".join(first + second))


main()
