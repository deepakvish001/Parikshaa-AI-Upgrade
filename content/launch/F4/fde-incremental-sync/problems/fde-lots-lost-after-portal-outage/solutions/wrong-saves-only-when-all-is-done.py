import sys
import json


class PortalDown(Exception):
    pass


class Source:
    def __init__(self, changes):
        self.changes, self.now = changes, 0

    def changed_after(self, time):
        return [dict(c) for c in self.changes if time < c["changed_at"] <= self.now]


class Portal:
    """The portal's side: each write meets the next event of the run."""

    def __init__(self, size):
        self.size, self.events, self.stored, self.writes = size, [], [], 0

    def write(self, batch):
        if len(batch) > self.size:
            sys.exit("a batch is longer than size")
        self.writes += 1
        if self.writes > 5000:
            sys.exit("more than 5000 writes: does your loop end?")
        event = self.events.pop(0) if self.events else "ok"
        if event == "down":
            raise PortalDown("the portal does not answer")
        room = len(batch) if event == "ok" else min(len(batch), event)
        self.stored += [c["changed_at"] for c in batch[:room]]
        return room


class Notebook:
    def __init__(self):
        self.time = 0

    def load(self):
        return self.time

    def save(self, time):
        self.time = time


def send_changes(source, portal, notebook, size):
    since = notebook.load()
    changes = source.changed_after(since)
    for i in range(0, len(changes), size):
        batch = changes[i:i + size]
        stored = portal.write(batch)
        if stored < len(batch):
            if stored > 0:
                notebook.save(batch[stored - 1]["changed_at"])
            return
    if changes:
        notebook.save(changes[-1]["changed_at"])


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        source, portal, notebook = Source(case["changes"]), Portal(case["size"]), Notebook()
        out = []
        for run in case["runs"]:
            source.now, portal.events, portal.stored = run["now"], list(run["portal"]), []
            try:
                send_changes(source, portal, notebook, case["size"])
            except PortalDown:
                pass
            out.append({"stored": portal.stored, "mark": notebook.time})
        print(json.dumps(out, sort_keys=True))


main()
