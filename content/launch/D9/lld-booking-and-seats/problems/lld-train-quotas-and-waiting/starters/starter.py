class QuotaRule:
    def allows(self, age, woman):
        raise NotImplementedError


class Notice:
    def moved_up(self, ticket, seat):
        raise NotImplementedError


class Train:
    def __init__(self, notice):
        pass  # TODO

    def add_quota(self, name, seats, longest, rule):
        return False

    def book(self, quota, age, woman):
        return 0

    def cancel(self, ticket):
        return False

    def make_chart(self):
        return False

    def status(self, ticket):
        return ""

    def seats(self):
        return []


# ---- The program around your classes. ----
class All(QuotaRule):
    def allows(self, age, woman):
        return True


class Women(QuotaRule):
    def allows(self, age, woman):
        return woman


class FromAge(QuotaRule):
    def __init__(self, least):
        self.least = least

    def allows(self, age, woman):
        return age >= self.least


class Printer(Notice):
    def moved_up(self, ticket, seat):
        print("up", ticket, seat)


def main():
    train = Train(Printer())
    for _ in range(int(input())):
        name, *rest = input().split()
        if name == "quota":
            kind = rest[3]
            rule = All() if kind == "all" else Women() if kind == "women" else FromAge(int(rest[4]))
            print("yes" if train.add_quota(rest[0], int(rest[1]), int(rest[2]), rule) else "no")
        elif name == "book":
            print(train.book(rest[0], int(rest[1]), rest[2] == "w"))
        elif name == "cancel":
            print("yes" if train.cancel(int(rest[0])) else "no")
        elif name == "chart":
            print("yes" if train.make_chart() else "no")
        elif name == "status":
            print(train.status(int(rest[0])))
        else:
            row = train.seats()
            print(" ".join(map(str, row)) or "-")
            row.clear()


main()
