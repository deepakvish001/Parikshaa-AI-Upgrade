class Bank:
    def accepts(self, card):
        raise NotImplementedError

    def check(self, card, pin):
        raise NotImplementedError

    def block(self, card):
        raise NotImplementedError

    def take(self, card, amount):
        raise NotImplementedError


class CashMachine:
    def __init__(self, bank, cash):
        pass  # TODO: the machine, and a class for each state

    def fill(self, amount):
        return ""

    def insert(self, card):
        return ""

    def pin(self, code):
        return ""

    def amount(self, rupees):
        return ""

    def cancel(self):
        return ""

    def state(self):
        return ""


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
