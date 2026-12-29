class Limit:
    def allows(self, day, amount):
        raise NotImplementedError

    def spent(self, day, amount):
        raise NotImplementedError


class DayLimit(Limit):
    def __init__(self, most):
        self._most = most
        self._day = self._sum = 0

    def allows(self, day, amount):
        already = self._sum if day == self._day else 0
        return already + amount <= self._most

    def spent(self, day, amount):
        if day != self._day:
            self._day, self._sum = day, 0
        self._sum += amount


class CountLimit(Limit):
    """One spending is one unit, whatever the amount."""

    def __init__(self, most):
        self._units = DayLimit(most)

    def allows(self, day, amount):
        return self._units.allows(day, 1)

    def spent(self, day, amount):
        self._units.spent(day, 1)


class Wallet:
    def __init__(self, most):
        self._most = most
        self._balance = 0
        self._limits = []
        self._entries = []

    def add_limit(self, limit):
        self._limits.append(limit)

    def add(self, day, amount):
        if not self._has_room(amount):
            return "full"
        self._move("add", amount, amount)
        return "ok"

    def pay(self, day, amount):
        refusal = self._refusal(day, amount)
        if refusal:
            return refusal
        self._spend("pay", day, amount)
        return "ok"

    def send(self, day, amount, other):
        refusal = self._refusal(day, amount)
        if refusal:
            return refusal
        if not other._has_room(amount):
            return "full"
        self._spend("sent", day, amount)
        other._move("got", amount, amount)
        return "ok"

    def balance(self):
        return self._balance

    def statement(self, count):
        return self._entries if count >= len(self._entries) else self._entries[-count:]

    def _has_room(self, amount):
        return self._balance + amount <= self._most

    def _refusal(self, day, amount):
        if amount > self._balance:
            return "low"
        if not all(limit.allows(day, amount) for limit in self._limits):
            return "limit"
        return ""

    def _spend(self, kind, day, amount):
        self._move(kind, amount, -amount)
        for limit in self._limits:
            limit.spent(day, amount)

    def _move(self, kind, amount, change):
        self._balance += change
        self._entries.append(f"{kind}:{amount}:{self._balance}")


# ---- The program around your classes. ----
class Guard(Limit):
    def __init__(self, top):
        self.top, self.calls, self.sum = top, 0, 0

    def allows(self, day, amount):
        return amount <= self.top

    def spent(self, day, amount):
        self.calls += 1
        self.sum += amount


def main():
    kinds = {"daily": DayLimit, "times": CountLimit, "guard": Guard}
    wallets, limits = {}, {}
    for _ in range(int(input())):
        name, who, *a = input().split()
        if name == "wallet":
            wallets[who] = Wallet(int(a[0]))
        elif name in kinds:
            limits[who] = kinds[name](int(a[0]))
        elif name == "limit":
            wallets[who].add_limit(limits[a[0]])
        elif name == "add":
            print(wallets[who].add(int(a[0]), int(a[1])))
        elif name == "pay":
            print(wallets[who].pay(int(a[0]), int(a[1])))
        elif name == "send":
            print(wallets[who].send(int(a[0]), int(a[1]), wallets[a[2]]))
        elif name == "balance":
            print(wallets[who].balance())
        elif name == "statement":
            entries = wallets[who].statement(int(a[0]))
            print(" ".join(entries) or "-")
            entries.clear()
        else:
            print(limits[who].calls, limits[who].sum)


main()
