import sys


class Worker:
    def __init__(self, log, store):
        self.log, self.store = log, store

    def run(self):
        offset = self.store.load("#offset")
        while True:
            message = self.log.read(offset)
            if message is None:
                return
            desk, number, *order = message
            offset += 1
            last = "#last " + desk
            changes = {"#offset": offset}
            if number > self.store.load(last):
                changes[last] = number
                changes.update(self.effect(*order))
            taken = {k: changes.pop(k) for k in list(changes)[3:]}
            self.store.save(changes)
            if taken:
                self.store.save(taken)

    def effect(self, kind, student, *rest):
        """The new numbers after an order that is no repeat; nothing is saved here."""
        load = self.store.load
        have = load(student)
        if kind == "add":
            return {student: have + rest[0]}
        taker, n = rest
        if have < n:
            return {"#refused": load("#refused") + 1}
        return {student: have - n, taker: load(taker) + n}


# ---- The program around your class: the log, the store and the crashes. ----
class Crash(BaseException):
    pass


class Log:
    def __init__(self):
        self.messages, self.crashes, self.reads = [], set(), 0

    def read(self, offset):
        self.reads += 1
        if f"r{self.reads}" in self.crashes:
            raise Crash
        return self.messages[offset] if offset < len(self.messages) else None


class Store:
    def __init__(self):
        self.numbers, self.crashes, self.saves = {}, set(), 0

    def load(self, name):
        return self.numbers.get(name, 0)

    def save(self, changes):
        if len(changes) > 4:
            print("save too large")
            sys.exit(0)
        self.saves += 1
        if f"b{self.saves}" in self.crashes:
            raise Crash
        self.numbers.update(changes)
        if f"a{self.saves}" in self.crashes:
            raise Crash


def main():
    log, store = Log(), Store()
    for _ in range(int(input())):
        kind, *w = input().split()
        if kind == "msg":
            log.messages.append((w[0], int(w[1]), *w[2:-1], int(w[-1])))
        elif kind == "work":
            log.crashes = store.crashes = set(w)
            log.reads = store.saves = 0
            while True:
                try:
                    Worker(log, store).run()
                    break
                except Crash:
                    pass
        else:
            have = store.numbers
            students = [f"{s} {have[s]}" for s in sorted(have) if s[0] != "#" and have[s]]
            print(*students, "refused", store.load("#refused"))


main()
