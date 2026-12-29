import json


class Stop(Exception):
    """A rule of the desk was broken."""


class Desk:
    """The website's requests, the two systems behind us, and the clock."""

    def __init__(self, case):
        self.case, self.at, self.clock, self.open = case, 0, 0, None
        self.saved, self.refused, self.late, self.holds = [], [], [], []

    def now(self):
        return self.clock

    def next(self):
        if self.open is not None:
            raise Stop("the last request has no answer")
        if self.at >= len(self.case["requests"]):
            return None
        self.open = self.case["requests"][self.at]
        self.at += 1
        self.clock = max(self.clock, self.open["at"])
        return {"id": self.open["id"], "until": self.open["until"]}

    def ask(self, kind, id, limit):
        self.check(id)
        if limit < 1:
            raise Stop("a limit under 1 second")
        takes, word = self.open[kind]
        self.clock += min(takes, limit)
        if word == "yes":
            self.holds.append([kind, id])
        return word if takes <= limit else "timeout"

    def hold_paper(self, id, limit):
        return self.ask("paper", id, limit)

    def hold_press(self, id, limit):
        return self.ask("press", id, limit)

    def undo_paper(self, id):
        self.holds = [h for h in self.holds if h != ["paper", id]]

    def undo_press(self, id):
        self.holds = [h for h in self.holds if h != ["press", id]]

    def save(self, id):
        self.check(id)
        if ["paper", id] not in self.holds or ["press", id] not in self.holds:
            raise Stop("saved without paper and press")
        self.undo_paper(id)
        self.undo_press(id)
        self.clock += self.case["save"]
        self.saved.append([id, self.clock + self.case["back"]])
        if self.clock + self.case["back"] > self.open["until"]:
            self.late.append(id)
        self.open = None

    def refuse(self, id):
        self.check(id)
        self.refused.append([id, self.clock])
        self.open = None

    def check(self, id):
        if self.open is None or self.open["id"] != id:
            raise Stop("this is not the request you took")


def serve(desk, usual, most, save, back):
    while True:
        request = desk.next()
        if request is None:
            return
        id, last = request["id"], request["until"] - back - save
        undo, begun = [], desk.now()
        fine = request["until"] - desk.now() >= usual
        for hold, take_back in ((desk.hold_paper, desk.undo_paper), (desk.hold_press, desk.undo_press)):
            limit = min(most, last - begun)
            if not fine or limit < 1:
                fine = False
                break
            said = hold(id, limit)
            if said != "no":
                undo.append(take_back)
            fine = said == "yes"
        if fine:
            desk.save(id)
        else:
            for take_back in reversed(undo):
                take_back(id)
            desk.refuse(id)


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        desk = Desk(case)
        try:
            serve(desk, case["usual"], case["most"], case["save"], case["back"])
            answer = {"saved": desk.saved, "refused": desk.refused, "late": desk.late, "left": sorted(desk.holds)}
        except Stop as why:
            answer = {"stopped": str(why)}
        print(json.dumps(answer, sort_keys=True))


main()
