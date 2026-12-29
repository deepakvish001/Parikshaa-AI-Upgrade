class Payment:
    def __init__(self, payer, receiver, amount):
        self.payer, self.receiver, self.amount = payer, receiver, amount


class Planner:
    def plan(self, balances):
        raise NotImplementedError


class FewPayments(Planner):
    def plan(self, balances):
        return []  # TODO


class Group:
    def __init__(self, planner):
        pass

    def join(self, name):
        return False

    def spend(self, payer, amount, names):
        return False

    def pay(self, payer, receiver, amount):
        return False

    def leave(self, name):
        return False

    def balance(self, name):
        return 0

    def use_planner(self, planner):
        pass

    def suggest(self):
        return []

    def settle(self):
        return []


# ---- The program around your classes. ----
class FirstCollects(Planner):
    def plan(self, balances):
        names = sorted(balances)
        payments = [Payment(n, names[0], -balances[n]) for n in names[1:] if balances[n] < 0]
        payments += [Payment(names[0], n, balances[n]) for n in names[1:] if balances[n] > 0]
        balances.clear()
        return payments


def main():
    groups = {}
    group = None
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "group":
            if a[0] not in groups:
                groups[a[0]] = Group(FewPayments())
            group = groups[a[0]]
        elif name == "plan":
            group.use_planner(FewPayments() if a[0] == "few" else FirstCollects())
        elif name == "balance":
            print(group.balance(a[0]))
        elif name in ("suggest", "settle"):
            payments = group.suggest() if name == "suggest" else group.settle()
            print(" ".join(f"{p.payer}>{p.receiver}:{p.amount}" for p in payments) or "-")
        else:
            if name == "join":
                done = group.join(a[0])
            elif name == "leave":
                done = group.leave(a[0])
            elif name == "pay":
                done = group.pay(a[0], a[1], int(a[2]))
            else:
                done = group.spend(a[0], int(a[1]), a[3:])
            print("ok" if done else "no")


main()
