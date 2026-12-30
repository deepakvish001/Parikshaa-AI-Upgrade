import copy


class StoreDown(Exception):
    pass


class PermitService:
    def __init__(self, store):
        self.store = store

    def valid(self, now, permit):
        """The permit's record when it exists and is not over, otherwise None."""
        record = self.store.read("permit:" + permit)
        return record if record and now < record["end"] else None

    def issue(self, now, request, plate, days):
        before = self.store.read("request:" + request)
        if before and self.valid(now, before["permit"]):
            same = before["plate"] == plate and before["days"] == days
            return before["permit"] if same else "mismatch"
        held = self.check(now, plate)
        if held != "none":
            return "already " + held
        number = (self.store.read("last") or 0) + 1
        permit = f"P{number}"
        self.store.write({
            "last": number,
            "permit:" + permit: {"plate": plate, "end": now + days},
            "plate:" + plate: permit,
            "request:" + request: {"plate": plate, "days": days, "permit": permit},
        })
        return permit

    def check(self, now, plate):
        newest = self.store.read("plate:" + plate)
        return newest if newest and self.valid(now, newest) else "none"

    def cancel(self, now, permit):
        record = self.valid(now, permit)
        if not record:
            return "not valid"
        self.store.write({"permit:" + permit: {"plate": record["plate"], "end": now}})
        return "cancelled"


# ---- The program around your class: it plays the store and its failures. ----
class Store:
    def __init__(self):
        self.saved, self.trouble, self.reads = {}, None, 0

    def read(self, key):
        self.reads += 1
        if self.reads > 4:
            print("too many reads")
            raise SystemExit
        return copy.deepcopy(self.saved.get(key))

    def write(self, changes):
        trouble, self.trouble = self.trouble, None
        if trouble != "down":
            self.saved.update(copy.deepcopy(changes))
        if trouble:
            raise StoreDown()


def main():
    store = Store()
    for _ in range(int(input())):
        w = input().split()
        if w[0] in ("down", "lost"):
            store.trouble = w[0]
            continue
        store.reads = 0
        service = PermitService(store)
        try:
            if w[0] == "issue":
                print(service.issue(int(w[1]), w[2], w[3], int(w[4])))
            elif w[0] == "check":
                print(service.check(int(w[1]), w[2]))
            else:
                print(service.cancel(int(w[1]), w[2]))
        except StoreDown:
            print("no answer")


main()
