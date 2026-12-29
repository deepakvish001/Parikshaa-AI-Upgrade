class SavingsAccount:
    def __init__(self, opening, floor):
        self._balance = opening
        SavingsAccount._floor = floor

    def deposit(self, amount):
        if amount < 1:
            return False
        self._balance += amount
        return True

    def withdraw(self, amount):
        if amount < 1 or amount > self.available():
            return False
        self._balance -= amount
        return True

    def set_floor(self, new_floor):
        if new_floor < 0 or new_floor > self._balance:
            return False
        SavingsAccount._floor = new_floor
        return True

    def balance(self):
        return self._balance

    def available(self):
        return self._balance - self._floor


# ---- The program around your classes. ----
def main():
    accounts = {}
    for _ in range(int(input())):
        name, who, *rest = input().split()
        a = [int(x) for x in rest]
        if name == "open":
            accounts[who] = SavingsAccount(a[0], a[1])
            continue
        account = accounts[who]
        if name == "balance":
            print(account.balance())
        elif name == "available":
            print(account.available())
        else:
            change = {"deposit": account.deposit, "withdraw": account.withdraw, "floor": account.set_floor}[name]
            print("yes" if change(a[0]) else "no")


main()
