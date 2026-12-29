class Ledger:
    def __init__(self, owner):
        pass  # TODO

    def owner(self):
        return ""

    def earn(self, amount, note):
        pass

    def spend(self, amount, note):
        return False

    def send_to(self, other, amount):
        return False

    def balance(self):
        return 0

    def history(self):
        return []


# ---- The program around your classes. ----
def main():
    ledgers, labels = {}, {}
    for _ in range(int(input())):
        name, key, *a = input().split()
        if name == "open":
            ledgers[key] = Ledger(a[0])
            continue
        ledger = ledgers[key]
        if name == "earn":
            ledger.earn(int(a[0]), a[1])
        elif name == "spend":
            print("ok" if ledger.spend(int(a[0]), a[1]) else "refused")
        elif name == "send":
            print("ok" if ledger.send_to(ledgers[a[0]], int(a[1])) else "refused")
        elif name == "balance":
            print(ledger.balance())
        elif name == "history":
            lines = ledger.history()
            print(", ".join(lines) or "-")
            lines.clear()
        elif name == "label":
            labels[ledger] = a[0]
        else:
            print(labels.get(ledger, "-"))


main()
