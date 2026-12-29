import sys
import json


class Stop(Exception):
    """A rule of the store was broken."""


class Store:
    """The order system, its clock, and the people at the counter."""

    def __init__(self, rows, counter, takes):
        self.rows, self.counter, self.takes = rows, list(counter), takes
        self.clock, self.drawings, self.waited = 0, 0, 0
        self.held, self.kept_back = None, []

    def lock(self, no):
        if self.held is not None:
            raise Stop("lock while a row is held")
        self.held = no

    def unlock(self, no):
        if self.held != no:
            raise Stop("unlock without the lock")
        self.held = None
        for at, change in self.kept_back:
            self.waited += self.clock - at
            self.change(no, change)
        self.kept_back = []

    def read(self, no):
        if self.held != no:
            raise Stop("read without the lock")
        return dict(self.rows[no]) if no in self.rows else None

    def write(self, no, row):
        if self.held != no:
            raise Stop("write without the lock")
        self.rows[no] = dict(row)

    def change(self, no, change):
        if change is None:
            self.rows.pop(no, None)
        elif no in self.rows:
            self.rows[no].update(change)

    def draw(self, design, words):
        self.clock += self.takes[self.drawings % len(self.takes)]
        self.drawings += 1
        if self.drawings > 1000:
            sys.exit("more than 1000 drawings: does your loop end?")
        while self.counter and self.counter[0][0] <= self.clock:
            at, no, change = self.counter.pop(0)
            if no == self.held:
                self.kept_back.append((at, change))
            else:
                self.change(no, change)
        return design + ": " + words


def make_proof(store, draw, no, tries):
    drawn = proof = None
    while True:
        store.lock(no)
        row = store.read(no)
        if row is None and drawn is None:
            store.unlock(no)
            return "gone"
        row = row or {"design": drawn[0], "words": drawn[1], "advance": 0, "proof": ""}
        wanted = (row["design"], row["words"])
        if drawn == wanted:
            row["proof"] = proof
            store.write(no, row)
            store.unlock(no)
            return "done"
        store.unlock(no)
        if tries == 0:
            return "changing"
        tries -= 1
        drawn, proof = wanted, draw(*wanted)


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        store = Store(case["rows"], case["counter"], case["takes"])
        try:
            said = [make_proof(store, store.draw, no, case["tries"]) for no in case["make"]]
            if store.held is not None:
                raise Stop("a row is still locked at the end")
            answer = {"said": said, "rows": store.rows, "drawings": store.drawings, "waited": store.waited}
        except Stop as why:
            answer = {"stopped": str(why)}
        print(json.dumps(answer, sort_keys=True))


main()
