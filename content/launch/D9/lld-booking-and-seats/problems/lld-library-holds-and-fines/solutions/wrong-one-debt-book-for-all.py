class FinePolicy:
    def fine(self, days_late):
        raise NotImplementedError


class DailyFine(FinePolicy):
    def __init__(self, per_day, cap):
        self._per_day, self._cap = per_day, cap

    def fine(self, days_late):
        return min(self._cap, self._per_day * days_late)


class Title:
    def __init__(self):
        self.shelf, self.kept, self.line = 0, [], []

    def arrive(self):
        if self.line:
            self.kept.append(self.line.pop(0))
        else:
            self.shelf += 1

    def give_to(self, member):
        if member in self.kept:
            self.kept.remove(member)
        elif self.shelf > 0:
            self.shelf -= 1
        else:
            return False
        return True

    def join(self, member):
        if self.shelf > 0 or member in self.kept or member in self.line:
            return 0
        self.line.append(member)
        return len(self.line)

    def leave(self, member):
        if member in self.kept:
            self.kept.remove(member)
            self.arrive()
        elif member in self.line:
            self.line.remove(member)
        else:
            return False
        return True


class Library:
    _all_debts = {}

    def __init__(self, policy, loan_days, limit):
        self._policy, self._loan_days, self._limit = policy, loan_days, limit
        self._titles = {}
        self._loans = {}  # member -> {title: due day}
        self._debts = Library._all_debts

    def add_copies(self, title, count):
        shelf = self._titles.setdefault(title, Title())
        for _ in range(count):
            shelf.arrive()

    def borrow(self, member, title, day):
        loans = self._loans.setdefault(member, {})
        if title not in self._titles:
            return "unknown"
        if title in loans:
            return "has"
        if self._debts.get(member, 0) > 0:
            return "owes"
        if len(loans) >= self._limit:
            return "limit"
        if not self._titles[title].give_to(member):
            return "none"
        loans[title] = day + self._loan_days
        return "ok"

    def hold(self, member, title):
        if title not in self._titles or title in self._loans.get(member, {}):
            return 0
        return self._titles[title].join(member)

    def give_back(self, member, title, day):
        due = self._loans.get(member, {}).pop(title, None)
        if due is None:
            return -1
        self._titles[title].arrive()
        fine = self._policy.fine(day - due) if day > due else 0
        self._debts[member] = self._debts.get(member, 0) + fine
        return fine

    def drop_hold(self, member, title):
        return title in self._titles and self._titles[title].leave(member)

    def pay(self, member, amount):
        self._debts[member] = max(0, self._debts.get(member, 0) - amount)
        return self._debts[member]

    def waiting(self, title):
        return list(self._titles[title].line) if title in self._titles else []

    def kept(self, title):
        return list(self._titles[title].kept) if title in self._titles else []


# ---- The program around your classes. ----
class LumpFine(FinePolicy):
    def __init__(self, amount):
        self.amount = amount

    def fine(self, days_late):
        return self.amount


def show(members):
    text = " ".join(members) or "-"
    members.clear()
    return text


def main():
    libraries = {}
    for _ in range(int(input())):
        name, key, *w = input().split()
        if name == "open":
            a = [int(x) for x in w[3:]]
            libraries[key] = Library(DailyFine(*a) if w[2] == "daily" else LumpFine(*a), int(w[0]), int(w[1]))
            continue
        lib = libraries[key]
        if name == "copies":
            lib.add_copies(w[0], int(w[1]))
        elif name == "borrow":
            print(lib.borrow(w[0], w[1], int(w[2])))
        elif name == "back":
            print(lib.give_back(w[0], w[1], int(w[2])))
        elif name == "hold":
            print(lib.hold(w[0], w[1]))
        elif name == "drop":
            print("yes" if lib.drop_hold(w[0], w[1]) else "no")
        elif name == "pay":
            print(lib.pay(w[0], int(w[1])))
        else:
            print(show(lib.waiting(w[0]) if name == "line" else lib.kept(w[0])))


main()
