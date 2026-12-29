import sys
import json


class Stop(BaseException):
    """The machine stops. Do not catch this."""


class World:
    """Counts the calls of all runs, and stops the machine after some of them."""

    def __init__(self, stops):
        self.stops, self.calls = set(stops), 0

    def count(self):
        self.calls += 1
        if self.calls > 5000:
            sys.exit("more than 5000 calls: does your loop end?")
        if self.calls in self.stops:
            raise Stop


class Store:
    def __init__(self, world, bills):
        self.world = world
        self.data = {"bill:" + order: json.dumps(bill) for order, bill in bills.items()}

    def read(self, key):
        return json.loads(self.data.get(key, "null"))

    def write(self, pairs):
        self.data.update({key: json.dumps(value) for key, value in pairs.items()})
        self.world.count()


class Sms:
    def __init__(self, world):
        self.world, self.known, self.arrived, self.busy = world, set(), {}, {}

    def send(self, key, phone, text):
        free = self.busy.get(phone, 0) == 0
        if not free:
            self.busy[phone] -= 1
        elif key not in self.known:
            self.known.add(key)
            self.arrived.setdefault(phone, []).append(text)
        self.world.count()
        return free


def run(store, sms, changes):
    for c in changes:
        if store.read("sms:" + c["id"]) is None:
            bill = store.read("bill:" + c["order"]) + c["add"]
            text = f"{c['order']}: {c['what']} {c['add']}, bill {bill}"
            store.write({"bill:" + c["order"]: bill, "sms:" + c["id"]: {"text": text, "sent": False}})
    held = set()
    tries = (store.read("tries") or 0) + 1
    if any(not store.read("sms:" + c["id"])["sent"] for c in changes):
        store.write({"tries": tries})
    for c in changes:
        waiting = store.read("sms:" + c["id"])
        if waiting["sent"] or c["phone"] in held:
            continue
        if sms.send(f"{c['id']}/{tries}", c["phone"], waiting["text"]):
            store.write({"sms:" + c["id"]: {"text": waiting["text"], "sent": True}})
        else:
            held.add(c["phone"])


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        world = World(case["stops"])
        store, sms = Store(world, case["bills"]), Sms(world)
        runs, stopped = 0, True
        while stopped or runs <= len(case["busy"]):
            sms.busy = dict(case["busy"][runs]) if runs < len(case["busy"]) else {}
            runs, stopped = runs + 1, False
            try:
                run(store, sms, case["changes"])
            except Stop:
                stopped = True
        world.stops, before = set(), world.calls
        run(store, sms, case["changes"])
        bills = {order: store.read("bill:" + order) for order in case["bills"]}
        print(json.dumps({"bills": bills, "sms": sms.arrived, "extra": world.calls - before}, sort_keys=True))


main()
