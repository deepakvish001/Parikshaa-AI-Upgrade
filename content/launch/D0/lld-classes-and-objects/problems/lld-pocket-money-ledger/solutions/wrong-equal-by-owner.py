class Ledger:
    def __init__(self, owner):
        self._owner = owner
        self._balance = 0
        self._lines = []

    def __eq__(self, other):
        return isinstance(other, Ledger) and self._owner == other._owner

    def __hash__(self):
        return hash(self._owner)

    def owner(self):
        return self._owner

    def earn(self, amount, note):
        self._write("+", amount, note)

    def spend(self, amount, note):
        if amount > self._balance:
            return False
        self._write("-", amount, note)
        return True

    def send_to(self, other, amount):
        if other is self or not self.spend(amount, "to_" + other.owner()):
            return False
        other.earn(amount, "from_" + self._owner)
        return True

    def balance(self):
        return self._balance

    def history(self):
        return list(self._lines)

    def _write(self, sign, amount, note):
        self._balance += amount if sign == "+" else -amount
        self._lines.append(f"{sign}{amount} {note} {self._balance}")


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
