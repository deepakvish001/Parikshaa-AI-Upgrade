class Student:
    def __init__(self, marks, income, distance):
        self._facts = {"marks": marks, "income": income, "distance": distance}

    def get(self, field):
        return self._facts[field]


class Rule:
    def passes(self, student):
        raise NotImplementedError


class AtLeast(Rule):
    def __init__(self, field, least):
        self._field, self._least = field, least

    def passes(self, student):
        return student.get(self._field) >= self._least


class AllOf(Rule):
    def __init__(self, rules):
        self._rules = tuple(rules)

    def passes(self, student):
        return all(rule.passes(student) for rule in self._rules)


class AnyOf(Rule):
    def __init__(self, rules):
        self._rules = list(rules)

    def passes(self, student):
        return any(rule.passes(student) for rule in self._rules)


class Not(Rule):
    def __init__(self, rule):
        self._rule = rule
        self._answer = None

    def passes(self, student):
        if self._answer is None:
            self._answer = not self._rule.passes(student)
        return self._answer


# ---- The program around your classes. ----
class Below(Rule):
    def __init__(self, name, field, limit, asked):
        self.name, self.field, self.limit, self.asked = name, field, limit, asked

    def passes(self, student):
        self.asked.append(self.name)
        return student.get(self.field) < self.limit


def main():
    student, rules, lists, asked = Student(0, 0, 0), {}, {}, []
    for _ in range(int(input())):
        word, *a = input().split()
        if word == "student":
            student = Student(int(a[0]), int(a[1]), int(a[2]))
        elif word == "least":
            rules[a[0]] = AtLeast(a[1], int(a[2]))
        elif word == "below":
            rules[a[0]] = Below(a[0], a[1], int(a[2]), asked)
        elif word in ("all", "any"):
            lists[a[0]] = [rules[r] for r in a[2:]]
            rules[a[0]] = (AllOf if word == "all" else AnyOf)(lists[a[0]])
        elif word == "not":
            rules[a[0]] = Not(rules[a[1]])
        elif word == "more":
            lists[a[0]].append(rules[a[1]])
        else:
            asked.clear()
            answer = "yes" if rules[a[0]].passes(student) else "no"
            print(answer, *(asked or ["-"]))


main()
