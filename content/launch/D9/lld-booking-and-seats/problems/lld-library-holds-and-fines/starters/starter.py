class FinePolicy:
    def fine(self, days_late):
        raise NotImplementedError


class DailyFine(FinePolicy):
    def __init__(self, per_day, cap):
        pass  # TODO

    def fine(self, days_late):
        return 0


class Library:
    def __init__(self, policy, loan_days, limit):
        pass

    def add_copies(self, title, count):
        pass

    def borrow(self, member, title, day):
        return ""

    def hold(self, member, title):
        return 0

    def give_back(self, member, title, day):
        return 0

    def drop_hold(self, member, title):
        return False

    def pay(self, member, amount):
        return 0

    def waiting(self, title):
        return []

    def kept(self, title):
        return []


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
