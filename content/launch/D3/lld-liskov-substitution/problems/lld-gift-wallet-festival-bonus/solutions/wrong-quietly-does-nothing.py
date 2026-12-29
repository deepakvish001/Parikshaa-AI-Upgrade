class Wallet:
    def balance(self):
        raise NotImplementedError

    def pay(self, amount):
        raise NotImplementedError


class Rechargeable(Wallet):
    def recharge(self, amount):
        raise NotImplementedError


class Purse:
    def __init__(self, amount):
        self.amount = amount

    def take(self, amount):
        if amount > self.amount:
            return False
        self.amount -= amount
        return True

    def add(self, amount):
        self.amount += amount


class RechargeWallet(Rechargeable):
    def __init__(self, balance):
        self._purse = Purse(balance)

    def balance(self):
        return self._purse.amount

    def pay(self, amount):
        return self._purse.take(amount)

    def recharge(self, amount):
        self._purse.add(amount)


class GiftWallet(Rechargeable):
    def recharge(self, amount):
        pass

    def __init__(self, balance):
        self._purse = Purse(balance)

    def balance(self):
        return self._purse.amount

    def pay(self, amount):
        return self._purse.take(amount)


# ---- The program around your classes. ----
def main():
    wallets = {}
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "open":
            wallets[a[0]] = RechargeWallet(int(a[1]))
        elif name == "gift":
            wallets[a[0]] = GiftWallet(int(a[1]))
        elif name == "pay":
            print("paid" if wallets[a[0]].pay(int(a[1])) else "refused")
        elif name == "balance":
            print(wallets[a[0]].balance())
        elif name == "bonus":
            for w in wallets.values():
                if isinstance(w, Rechargeable):
                    try:
                        w.recharge(int(a[0]))
                    except ValueError:
                        print("broken")
        else:
            print(" ".join(n for n, w in wallets.items() if isinstance(w, Rechargeable)) or "-")


main()
