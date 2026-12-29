class ChangeMaker:
    def pick(self, amount, coins):
        raise NotImplementedError


class LargestFirst(ChangeMaker):
    def pick(self, amount, coins):
        return []  # TODO


class SnackMachine:
    def __init__(self, change_maker):
        pass

    def open_service(self):
        return False

    def close_service(self):
        return False

    def load(self, slot, price, count):
        return False

    def add_coins(self, value, count):
        return False

    def insert(self, value):
        return False

    def credit(self):
        return 0

    def buy(self, slot):
        return ""

    def cancel(self):
        return 0

    def take_tray(self):
        return []

    def cash(self):
        return 0


# ---- The program around your classes. ----
class SmallestFirst(ChangeMaker):
    def pick(self, amount, coins):
        picked = []
        for value in sorted(coins):
            while coins[value] > 0 and value <= amount:
                coins[value] -= 1
                amount -= value
                picked.append(value)
        return picked if amount == 0 else []


def main():
    machines = {}
    for _ in range(int(input())):
        name, m, *a = input().split()
        if name == "new":
            machines[m] = SnackMachine(LargestFirst() if a[0] == "largest" else SmallestFirst())
            continue
        machine = machines[m]
        if name == "open":
            r = machine.open_service()
        elif name == "close":
            r = machine.close_service()
        elif name == "load":
            r = machine.load(a[0], int(a[1]), int(a[2]))
        elif name == "coins":
            r = machine.add_coins(int(a[0]), int(a[1]))
        elif name == "insert":
            r = machine.insert(int(a[0]))
        elif name == "buy":
            r = machine.buy(a[0])
        elif name == "cancel":
            r = machine.cancel()
        elif name == "take":
            r = " ".join(map(str, machine.take_tray())) or "-"
        else:
            r = machine.credit() if name == "credit" else machine.cash()
        print(("yes" if r else "no") if isinstance(r, bool) else r)


main()
