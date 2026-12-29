class Payment:
    def __init__(self, payer, receiver, amount):
        self.payer, self.receiver, self.amount = payer, receiver, amount


class Planner:
    def plan(self, balances):
        raise NotImplementedError


class FewPayments(Planner):
    def plan(self, balances):
        left = dict(sorted(balances.items()))
        payments = []
        while any(left.values()):
            payer, receiver = self._next_pair(left)
            amount = min(-left[payer], left[receiver])
            left[payer] += amount
            left[receiver] -= amount
            payments.append(Payment(payer, receiver, amount))
        return payments

    def _next_pair(self, left):
        payers = [n for n in left if left[n] < 0]
        receivers = [n for n in left if left[n] > 0]
        for payer in payers:
            for receiver in receivers:
                if left[payer] + left[receiver] == 0:
                    return payer, receiver
        return min(payers, key=left.get), max(receivers, key=left.get)


class Group:
    def __init__(self, planner):
        self._planner = planner
        self._balances = {}

    def join(self, name):
        if name in self._balances:
            return False
        self._balances[name] = 0
        return True

    def spend(self, payer, amount, names):
        if payer not in self._balances or len(set(names)) < len(names):
            return False

        share, extra = divmod(amount, len(names))
        for i, name in enumerate(names):
            if name not in self._balances:
                return False
            part = share + (1 if i < extra else 0)
            self._balances[name] -= part
            self._balances[payer] += part
        return True

    def pay(self, payer, receiver, amount):
        if payer == receiver or payer not in self._balances or receiver not in self._balances:
            return False
        self._balances[payer] += amount
        self._balances[receiver] -= amount
        return True

    def leave(self, name):
        if self._balances.get(name) != 0:
            return False
        del self._balances[name]
        return True

    def balance(self, name):
        return self._balances.get(name, 0)

    def use_planner(self, planner):
        self._planner = planner

    def suggest(self):
        return self._planner.plan(dict(self._balances))

    def settle(self):
        payments = self.suggest()
        for p in payments:
            self.pay(p.payer, p.receiver, p.amount)
        return payments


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
