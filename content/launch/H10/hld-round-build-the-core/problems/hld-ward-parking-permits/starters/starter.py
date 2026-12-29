import copy


class StoreDown(Exception):
    pass


class PermitService:
    def __init__(self, store):
        self.store = store

    def issue(self, now, request, plate, days):
        # TODO: look at the store, then at most one write
        return "none"

    def check(self, now, plate):
        return "none"

    def cancel(self, now, permit):
        return "not valid"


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
