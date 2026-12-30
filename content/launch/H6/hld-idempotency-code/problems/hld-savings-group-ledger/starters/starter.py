class Ledger:
    def __init__(self, disk):
        # TODO: what does a new ledger learn from the disk?
        self.disk = disk

    def transfer(self, id, giver, taker, amount):
        return "ok"

    def balance(self, name):
        return 0


# ---- The program around your class. ----
class Crash(BaseException):
    pass


class Disk:
    def __init__(self):
        self.saved, self.plan = [], ""

    def lines(self):
        return [[id, [list(e) for e in entries]] for id, entries in self.saved]

    def append(self, id, entries):
        plan, self.plan = self.plan, ""
        if plan != "before":
            self.saved.append((id, [tuple(e) for e in entries]))
        if plan:
            raise Crash()


def main():
    disk = Disk()
    ledger, plan = Ledger(disk), ""
    for _ in range(int(input())):
        w = input().split()
        if w[0] == "crash":
            plan = w[1]
        elif w[0] == "balance":
            print(w[1], ledger.balance(w[1]))
        else:
            disk.plan, plan = plan, ""
            try:
                print(ledger.transfer(w[1], w[2], w[3], int(w[4])))
            except Crash:
                print("crash")
                ledger = Ledger(disk)
            disk.plan = ""
    amounts = [amount for _, entries in disk.saved for _, amount in entries]
    print("entries", len(amounts), "sum", sum(amounts))


main()
