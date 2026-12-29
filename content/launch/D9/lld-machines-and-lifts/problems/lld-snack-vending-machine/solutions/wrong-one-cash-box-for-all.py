class ChangeMaker:
    def pick(self, amount, coins):
        raise NotImplementedError


class LargestFirst(ChangeMaker):
    def pick(self, amount, coins):
        picked = []
        for value in sorted(coins, reverse=True):
            take = min(coins[value], amount // value)
            picked += [value] * take
            amount -= value * take
        return picked if amount == 0 else []


class SnackMachine:
    COINS = (1, 2, 5, 10, 20)
    BOX = dict.fromkeys(COINS, 0)

    def __init__(self, change_maker):
        self._maker = change_maker
        self._slots = {}
        self._own = self.BOX
        self._inserted = []
        self._tray = []
        self._service = False

    def open_service(self):
        if self._service or self._inserted:
            return False
        self._service = True
        return True

    def close_service(self):
        was_open, self._service = self._service, False
        return was_open

    def load(self, slot, price, count):
        if not self._service:
            return False
        old = self._slots.get(slot, (0, 0))[1]
        self._slots[slot] = (price, old + count)
        return True

    def add_coins(self, value, count):
        if not self._service or value not in self.COINS:
            return False
        self._own[value] += count
        return True

    def insert(self, value):
        if self._service or value not in self.COINS:
            return False
        self._inserted.append(value)
        return True

    def credit(self):
        return sum(self._inserted)

    def buy(self, slot):
        if self._service:
            return "service"
        if slot not in self._slots:
            return "unknown"
        price, count = self._slots[slot]
        if count == 0:
            return "sold_out"
        change = self.credit() - price
        if change < 0:
            return "short"
        pool = dict(self._own)
        for value in self._inserted:
            pool[value] += 1
        picked = self._maker.pick(change, dict(pool)) if change else []
        if change and not picked:
            return "no_change"
        for value in picked:
            pool[value] -= 1
        self._own = pool
        self._inserted = []
        self._tray += picked
        self._slots[slot] = (price, count - 1)
        return "ok"

    def cancel(self):
        back = self.credit()
        self._tray += self._inserted
        self._inserted = []
        return back

    def take_tray(self):
        coins, self._tray = self._tray, []
        return coins

    def cash(self):
        return sum(value * count for value, count in self._own.items())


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
