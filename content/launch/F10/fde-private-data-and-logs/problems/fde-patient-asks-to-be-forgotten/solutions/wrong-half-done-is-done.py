import sys
import json
from datetime import date, timedelta


class Busy(Exception):
    """The store does not answer any more this night."""


class Desk:
    """The lab's stores, and the copying jobs that run after your function."""

    def __init__(self, case):
        self.names = [name for name, _ in case["stores"]]
        self.records = {name: records for name, records in case["stores"]}
        self.pairs, self.patient = case["copies"], case["patient"]
        self.work = self.back = self.asked = 0

    def start_night(self, today, limits):
        self.today, self.limits, self.calls = today, limits, {}

    def stores(self):
        return list(self.names)

    def copies(self):
        return [list(pair) for pair in self.pairs]

    def _answer(self, store):
        self.asked += 1
        if self.asked > 100000:
            sys.exit("more than 100000 calls: does your loop end?")
        self.calls[store] = self.calls.get(store, 0) + 1
        if self.calls[store] > self.limits.get(store, 10 ** 6):
            raise Busy(store)

    def find(self, store):
        self._answer(store)
        return [dict(r, people=list(r["people"])) for r in self.records[store] if self.patient in r["people"]]

    def delete(self, store, id):
        self._answer(store)
        self.work += 1
        self.records[store] = [r for r in self.records[store] if r["id"] != id]

    def blank(self, store, id):
        self._answer(store)
        self.work += 1
        for r in self.records[store]:
            if r["id"] == id:
                r["people"] = [p for p in r["people"] if p != self.patient]

    def copy_all(self):
        for source, target in self.pairs:
            for r in self.records[source]:
                if self.patient not in r["people"]:
                    continue
                at = [i for i, q in enumerate(self.records[target]) if q["id"] == r["id"]]
                if at and self.patient in self.records[target][at[0]]["people"]:
                    continue
                self.back += 1
                fresh = dict(r, people=list(r["people"]))
                if at:
                    self.records[target][at[0]] = fresh
                else:
                    self.records[target].append(fresh)


def forget_tonight(desk, patient):
    sources = {s: [] for s in desk.stores()}
    for source, target in desk.copies():
        sources[target].append(source)
    fate = {}

    def settle(store):
        if store in fate:
            return fate[store]
        ends = [settle(s) for s in sources[store]]
        if any(end != "clean" for end in ends):
            fate[store] = "waiting"
            return "waiting"
        fate[store] = "busy"
        try:
            found = desk.find(store)
            fate[store] = "clean"
            for r in found:
                shared = any(p != patient for p in r["people"])
                by_law = r["keep_until"] is not None and desk.today <= r["keep_until"]
                if shared or by_law:
                    desk.blank(store, r["id"])
                else:
                    desk.delete(store, r["id"])
        except Busy:
            pass
        return fate[store]

    out = {"clean": [], "busy": [], "waiting": []}
    for store in sources:
        out[settle(store)].append(store)
    return out


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        desk, report = Desk(case), []
        for k in range(case["nights"]):
            today = str(date.fromisoformat(case["today"]) + timedelta(days=k))
            desk.start_night(today, {b["store"]: b["after"] for b in case["busy"] if b["night"] == k + 1})
            out = forget_tonight(desk, case["patient"])
            report.append({w: sorted(out[w]) for w in ("clean", "busy", "waiting")})
            desk.copy_all()
            if not out["busy"] and not out["waiting"]:
                break
        left = {s: sorted([r["id"], sorted(r["people"])] for r in desk.records[s]) for s in desk.names}
        print(json.dumps({"nights": report, "work": desk.work, "came_back": desk.back, "left": left}, sort_keys=True))


main()
