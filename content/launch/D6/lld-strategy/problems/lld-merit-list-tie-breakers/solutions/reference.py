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
        self._subject = subject

    def compare(self, a, b):
        return b.marks(self._subject) - a.marks(self._subject)


class ByName(Rule):
    def compare(self, a, b):
        return (a.name > b.name) - (a.name < b.name)


class Reversed(Rule):
    def __init__(self, rule):
        self._rule = rule

    def compare(self, a, b):
        return self._rule.compare(b, a)


class InOrder(Rule):
    def __init__(self, rules):
        self._rules = list(rules)

    def compare(self, a, b):
        for rule in self._rules:
            answer = rule.compare(a, b)
            if answer != 0:
                return answer
        return 0


class MeritList:
    def __init__(self, rule):
        self._rule = rule
        self._students = {}

    def add(self, student):
        self._students[student.name] = student

    def set_rule(self, rule):
        self._rule = rule

    def names(self):
        placed = sorted(self._students.values(), key=cmp_to_key(self._rule.compare))
        return [s.name for s in placed]

    def rank(self, name):
        if name not in self._students:
            return 0
        me = self._students[name]
        return 1 + sum(self._rule.compare(s, me) < 0 for s in self._students.values())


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
