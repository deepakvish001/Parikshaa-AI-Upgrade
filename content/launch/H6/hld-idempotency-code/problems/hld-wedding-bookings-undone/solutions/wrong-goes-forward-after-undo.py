class Runner:
    def __init__(self, log, call):
        self.log, self.call = log, call

    def ask(self, wedding, step, op):
        answer = "busy"
        while answer == "busy":
            answer = self.call(wedding, step, op)
        return answer

    def start(self, wedding, steps):
        self.log.append(["plan", wedding, steps])
        self.go_on(wedding, steps, [])

    def go_on(self, wedding, steps, booked):
        """Do what is left of a wedding whose steps in booked have a record."""
        for step in steps[len(booked):]:
            if self.ask(wedding, step, "do") == "no":
                for old in reversed(booked):
                    self.ask(wedding, old, "undo")
                    self.log.append(["free", wedding, old])
                break
            self.log.append(["booked", wedding, step])
            booked.append(step)
        self.log.append(["end", wedding])

    def resume(self):
        unfinished = {}
        for record in self.log.records():
            if record[0] == "plan":
                unfinished[record[1]] = (record[2], [])
            elif record[0] == "booked":
                unfinished[record[1]][1].append(record[2])
            elif record[0] == "free":
                unfinished[record[1]][1].remove(record[2])
            else:
                del unfinished[record[1]]
        for wedding, (steps, booked) in unfinished.items():
            self.go_on(wedding, steps, booked)


# ---- The program around your class. ----
import json


class Crash(BaseException):
    pass


class World:
    """The log, the other companies, and the crash that is planned."""

    def __init__(self):
        self.saved, self.steps, self.asked = [], {}, {}
        self.held, self.took_place, self.left = set(), [], 0

    def action(self):
        self.left -= 1
        if self.left == 0:
            raise Crash()

    def append(self, record):
        self.saved.append(json.dumps(record))
        self.action()

    def records(self):
        return json.loads("[" + ",".join(self.saved) + "]")

    def call(self, wedding, step, op):
        me = (wedding, step)
        answer, busy = self.steps[me]
        self.asked[me, op] = self.asked.get((me, op), 0) + 1
        if self.asked[me, op] <= busy:
            answer = "busy"
        elif op == "undo":
            answer = "ok"
        if answer == "ok" and (me in self.held) != (op == "do"):
            self.held ^= {me}
            self.took_place.append(f"{op}:{step}")
        self.action()
        return answer


def main():
    world = World()

    def server():
        runner = Runner(world, world.call)
        runner.resume()
        return runner

    runner = server()
    for _ in range(int(input())):
        w = input().split()
        world.took_place, names, crashes = [], [], []
        if w[0] == "book":
            for text in w[3:]:
                name, answer, busy = text.split(":")
                names.append(name)
                world.steps[w[1], name] = (answer, int(busy))
            if w[2] != "-":
                crashes = [int(x) for x in w[2].split(",")]
        started = False
        while True:
            world.left = crashes.pop(0) if crashes else 0
            try:
                if w[0] == "book" and not started:
                    started = True
                    runner.start(w[1], names)
                else:
                    runner = server()
                break
            except Crash:
                pass
        print(w[1] if w[0] == "book" else "restart", " ".join(world.took_place) or "-")


main()
