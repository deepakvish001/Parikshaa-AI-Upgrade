import sys
import json


class PowerCut(Exception):
    pass


class Store:
    """A small database: a write is done completely or not at all."""

    def __init__(self, start):
        self.data = {"minutes/" + worker: minutes for worker, minutes in start.items()}
        self.power = None  # writes until the cut; None: no cut

    def read(self, key):
        return self.data.get(key)

    def write(self, changes):
        if len(changes) > 20:
            sys.exit("more than 20 keys in one write")
        if self.power == 0:
            raise PowerCut()
        if self.power is not None:
            self.power -= 1
        self.data.update(changes)

    def totals(self):
        return {key[8:]: value for key, value in self.data.items() if key.startswith("minutes/")}


def load(store, batch):
    note = "lines done/" + batch["batch"]
    done = store.read(note) or 0
    for place in range(done, len(batch["lines"])):
        line = batch["lines"][place]
        total = "minutes/" + line["worker"]
        store.write({total: (store.read(total) or 0) + line["minutes"]})
    store.write({note: len(batch["lines"])})


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        store = Store(case["start"])
        for run in case["runs"]:
            store.power = run["cut"]
            try:
                load(store, case["batches"][run["batch"]])
            except PowerCut:
                pass
        print(json.dumps(store.totals(), sort_keys=True))


main()
