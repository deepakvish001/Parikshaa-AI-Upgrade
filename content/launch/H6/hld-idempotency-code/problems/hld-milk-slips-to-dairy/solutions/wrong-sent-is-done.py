class Centre:
    def __init__(self, disk):
        self.disk = disk

    def record(self, slip, farmer, litres):
        if self.disk.get("seen " + slip):
            return
        self.disk.save({
            "seen " + slip: 1,
            "total " + farmer: self.total(farmer) + litres,
            "waiting": self.waiting() + [[slip, farmer, litres]],
        })

    def waiting(self):
        gone = getattr(self, "gone", [])
        self.gone = [w for w in self.disk.get("waiting") or []]
        return [w for w in self.gone if w not in gone]

    def receipt(self, slip):
        self.disk.save({"waiting": [w for w in self.waiting() if w[0] != slip]})

    def total(self, farmer):
        return self.disk.get("total " + farmer) or 0


class Office:
    def __init__(self, disk):
        self.disk = disk

    def receive(self, slip, farmer, litres):
        if self.disk.get("got " + slip):
            return
        self.disk.save({
            "got " + slip: 1,
            "total " + farmer: self.total(farmer) + litres,
        })

    def total(self, farmer):
        return self.disk.get("total " + farmer) or 0


# ---- The program around your classes. ----
import json


class Crash(BaseException):
    pass


class Disk:
    def __init__(self):
        self.values, self.plan = {}, ""

    def get(self, name):
        return json.loads(self.values.get(name, "null"))

    def save(self, values):
        plan, self.plan = self.plan, ""
        if plan == "before":
            raise Crash()
        self.values.update({name: json.dumps(v) for name, v in values.items()})
        if plan:
            raise Crash()


class Side:
    """One server: its disk, its present object, and the crash that waits for it."""

    def __init__(self, make):
        self.make, self.disk, self.crash = make, Disk(), None
        self.now = make(self.disk)

    def call(self, method, *args):
        if self.crash:
            when, k = self.crash
            self.crash = (when, k - 1) if k > 1 else None
            self.disk.plan = when if k == 1 else ""
        try:
            getattr(self.now, method)(*args)
            if self.disk.plan:
                raise Crash()
            return True
        except Crash:
            self.disk.plan = ""
            self.now = self.make(self.disk)
            return False


def main():
    centre, office = Side(Centre), Side(Office)
    late = []

    def arrive(slip, back):
        if office.call("receive", *slip) and back:
            centre.call("receipt", slip[0])

    for _ in range(int(input())):
        w = input().split()
        if w[0] == "milk":
            if not centre.call("record", w[1], w[2], int(w[3])):
                centre.call("record", w[1], w[2], int(w[3]))
        elif w[0] == "crash":
            (centre if w[1] == "centre" else office).crash = (w[2], int(w[3]))
        elif w[0] == "round":
            copies, late = late, []
            for slip in copies:
                arrive(slip, True)
            for i, slip in enumerate([list(s) for s in centre.now.waiting()]):
                fate = w[1][i % len(w[1])]
                for _ in range({"x": 0, "2": 2}.get(fate, 1)):
                    arrive(slip, fate != "r")
                if fate == "l":
                    late.append(slip)
            print("waiting", len(centre.now.waiting()))
        else:
            print(w[1], centre.now.total(w[1]), office.now.total(w[1]))


main()
