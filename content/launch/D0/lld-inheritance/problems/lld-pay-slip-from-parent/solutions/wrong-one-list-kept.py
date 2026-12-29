class Employee:
    def __init__(self, basic):
        self._basic = basic
        self._leave = 0
        self._kept = []

    def take_leave(self, days):
        self._leave = min(30, self._leave + days)

    def parts(self):
        basic = self._basic // 30 * (30 - self._leave)
        self._kept[:2] = [basic, basic * 20 // 100]
        return self._kept

    def pay(self):
        return sum(self.parts())

    def slip(self):
        return " + ".join(map(str, self.parts())) + f" = {self.pay()}"


class Manager(Employee):
    def __init__(self, basic, team):
        super().__init__(basic)
        self._team = team

    def parts(self):
        got = super().parts()
        got.append(500 * self._team)
        return got


class Salesperson(Employee):
    def __init__(self, basic, sales):
        super().__init__(basic)
        self._sales = sales

    def parts(self):
        return super().parts() + [self._sales * 2 // 100]


# ---- The program around your classes. ----
class Director(Manager):
    def parts(self):
        return super().parts() + [5000]


def main():
    kinds = {"employee": Employee, "manager": Manager, "sales": Salesperson, "director": Director}
    staff = {}
    for _ in range(int(input())):
        word, name, *rest = input().split()
        a = [int(x) for x in rest]
        if word in kinds:
            staff[name] = kinds[word](*a)
        elif word == "leave":
            staff[name].take_leave(a[0])
        elif word == "parts":
            got = staff[name].parts()
            print(*got)
            got.clear()
        else:
            print(staff[name].pay() if word == "pay" else staff[name].slip())


main()
