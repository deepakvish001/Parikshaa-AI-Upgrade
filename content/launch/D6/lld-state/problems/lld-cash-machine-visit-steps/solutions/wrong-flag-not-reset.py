class Bank:
    def accepts(self, card):
        raise NotImplementedError

    def check(self, card, pin):
        raise NotImplementedError

    def block(self, card):
        raise NotImplementedError

    def take(self, card, amount):
        raise NotImplementedError


class Step:
    """A state of the machine. It refuses whatever a subclass does not allow."""

    name = ""

    def __init__(self, machine):
        self.machine = machine

    def fill(self, amount):
        return "refused"

    def insert(self, card):
        return "refused"

    def pin(self, code):
        return "refused"

    def amount(self, rupees):
        return "refused"

    def cancel(self):
        return "refused"


class Empty(Step):
    name = "empty"

    def fill(self, amount):
        self.machine.cash += amount
        self.machine.end_visit()
        return "ok"


class Ready(Empty):
    name = "ready"

    def insert(self, card):
        if not self.machine.bank.accepts(card):
            return "returned"
        known = getattr(self.machine, "pin_ok", False)
        self.machine.step = NeedAmount(self.machine, card) if known else NeedPin(self.machine, card)
        return "ok"


class Visit(Step):
    def __init__(self, machine, card):
        super().__init__(machine)
        self.card = card

    def cancel(self):
        self.machine.end_visit()
        return "card"


class NeedPin(Visit):
    name = "pin"
    wrong = 0

    def pin(self, code):
        if self.machine.bank.check(self.card, code):
            self.machine.pin_ok = True
            self.machine.step = NeedAmount(self.machine, self.card)
            return "ok"
        self.wrong += 1
        if self.wrong < 3:
            return "wrong"
        self.machine.bank.block(self.card)
        self.machine.end_visit()
        return "kept"


class NeedAmount(Visit):
    name = "amount"

    def amount(self, rupees):
        if rupees % 100 != 0:
            return "notes"
        if rupees > self.machine.cash:
            return "short"
        if not self.machine.bank.take(self.card, rupees):
            return "balance"
        self.machine.cash -= rupees
        self.machine.end_visit()
        return "paid"


class CashMachine:
    def __init__(self, bank, cash):
        self.bank, self.cash = bank, cash
        self.end_visit()

    def end_visit(self):
        self.step = Ready(self) if self.cash > 0 else Empty(self)

    def fill(self, amount):
        return self.step.fill(amount)

    def insert(self, card):
        return self.step.insert(card)

    def pin(self, code):
        return self.step.pin(code)

    def amount(self, rupees):
        return self.step.amount(rupees)

    def cancel(self):
        return self.step.cancel()

    def state(self):
        return self.step.name


# ---- The program around your classes. ----
class CityBank(Bank):
    def __init__(self):
        self.pins, self.balance, self.blocked, self.calls = {}, {}, set(), []

    def open_card(self, card, pin, balance):
        self.pins[card], self.balance[card] = pin, balance
        self.blocked.discard(card)

    def accepts(self, card):
        self.calls.append("accepts:" + card)
        return card in self.pins and card not in self.blocked

    def check(self, card, pin):
        self.calls.append("check:" + card)
        return self.pins[card] == pin

    def block(self, card):
        self.calls.append("block:" + card)
        self.blocked.add(card)

    def take(self, card, amount):
        self.calls.append(f"take:{card}:{amount}")
        if self.balance[card] < amount:
            return False
        self.balance[card] -= amount
        return True


def main():
    bank, machines = CityBank(), {}
    for _ in range(int(input())):
        p = input().split()
        if p[0] == "card":
            bank.open_card(p[1], int(p[2]), int(p[3]))
        elif p[0] == "machine":
            machines[p[1]] = CashMachine(bank, int(p[2]))
        elif p[0] == "calls":
            print(" ".join(bank.calls) or "-")
            bank.calls = []
        else:
            m = machines[p[1]]
            if p[0] == "fill":
                print(m.fill(int(p[2])))
            elif p[0] == "insert":
                print(m.insert(p[2]))
            elif p[0] == "pin":
                print(m.pin(int(p[2])))
            elif p[0] == "amount":
                print(m.amount(int(p[2])))
            else:
                print(m.cancel() if p[0] == "cancel" else m.state())


main()
