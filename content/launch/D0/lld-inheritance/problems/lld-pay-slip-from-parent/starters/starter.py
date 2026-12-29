class Employee:
    def __init__(self, basic):
        pass  # TODO

    def take_leave(self, days):
        pass

    def parts(self):
        return []

    def pay(self):
        return 0

    def slip(self):
        return ""


class Manager(Employee):
    def __init__(self, basic, team):
        pass

    def parts(self):
        return []


class Salesperson(Employee):
    def __init__(self, basic, sales):
        pass

    def parts(self):
        return []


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
