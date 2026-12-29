class Limit:
    def allows(self, day, amount):
        raise NotImplementedError

    def spent(self, day, amount):
        raise NotImplementedError


class DayLimit(Limit):
    def __init__(self, most):
        pass  # TODO

    def allows(self, day, amount):
        return False

    def spent(self, day, amount):
        pass


class CountLimit(Limit):
    def __init__(self, most):
        pass

    def allows(self, day, amount):
        return False

    def spent(self, day, amount):
        pass


class Wallet:
    def __init__(self, most):
        pass

    def add_limit(self, limit):
        pass

    def add(self, day, amount):
        return ""

    def pay(self, day, amount):
        return ""

    def send(self, day, amount, other):
        return ""

    def balance(self):
        return 0

    def statement(self, count):
        return []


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
