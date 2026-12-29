from functools import cmp_to_key


class Student:
    def __init__(self, name, maths, science, age):
        self.name, self.age = name, age
        self._marks = {"maths": maths, "science": science, "total": maths + science}

    def marks(self, subject):
        return self._marks[subject]


class Rule:
    def compare(self, a, b):
        raise NotImplementedError


class HigherMarks(Rule):
    def __init__(self, subject):
        pass  # TODO
    def compare(self, a, b):
        return 0
class ByName(Rule):
    def compare(self, a, b):
        return 0
class Reversed(Rule):
    def __init__(self, rule):
        pass
    def compare(self, a, b):
        return 0
class InOrder(Rule):
    def __init__(self, rules):
        pass
    def compare(self, a, b):
        return 0
class MeritList:
    def __init__(self, rule):
        pass
    def add(self, student):
        pass
    def set_rule(self, rule):
        pass
    def names(self):
        return []
    def rank(self, name):
        return 0


# ---- The program around your classes. ----
class Younger(Rule):
    def compare(self, a, b):
        return a.age - b.age


def main():
    merit = MeritList(InOrder([]))
    parts = []
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "add":
            merit.add(Student(a[0], int(a[1]), int(a[2]), int(a[3])))
        elif name == "marks":
            parts.append(HigherMarks(a[0]))
        elif name == "byname":
            parts.append(ByName())
        elif name == "younger":
            parts.append(Younger())
        elif name == "flip":
            parts[-1] = Reversed(parts[-1])
        elif name == "pack":
            parts = [InOrder(parts)]
        elif name == "clear":
            parts.clear()
        elif name == "use":
            merit.set_rule(InOrder(parts))
        elif name == "names":
            print(" ".join(merit.names()) or "-")
        else:
            print(merit.rank(a[0]))


main()
