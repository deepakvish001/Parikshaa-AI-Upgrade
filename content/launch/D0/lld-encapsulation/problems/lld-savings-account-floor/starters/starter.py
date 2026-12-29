class SavingsAccount:
    def __init__(self, opening, floor):
        pass  # TODO

    def deposit(self, amount):
        return False

    def withdraw(self, amount):
        return False

    def set_floor(self, new_floor):
        return False

    def balance(self):
        return 0

    def available(self):
        return 0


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
