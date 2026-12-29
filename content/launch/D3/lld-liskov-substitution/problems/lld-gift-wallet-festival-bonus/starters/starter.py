class Wallet:
    def balance(self):
        raise NotImplementedError

    def pay(self, amount):
        raise NotImplementedError


class Rechargeable(Wallet):
    def recharge(self, amount):
        raise NotImplementedError


class RechargeWallet(Rechargeable):
    def __init__(self, balance):
        self._balance = balance

    def balance(self):
        return self._balance

    def pay(self, amount):
        if amount > self._balance:
            return False
        self._balance -= amount
        return True

    def recharge(self, amount):
        self._balance += amount
# TODO: the child refuses what its parent promised
class GiftWallet(RechargeWallet):
    def recharge(self, amount):
        raise ValueError("no money goes into a gift wallet")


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
