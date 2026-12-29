class Form:
    def __init__(self, name, age, plan):
        self.name, self.age, self.plan = name, age, plan


class Rule:
    def problem(self, form):
        raise NotImplementedError


class Step:
    def name(self):
        raise NotImplementedError

    def run(self, number, form):
        raise NotImplementedError


class Audit:
    def write(self, line):
        raise NotImplementedError


class NameRule(Rule):
    def __init__(self, least):
        pass  # TODO

    def problem(self, form):
        return ""


class AgeRule(Rule):
    def __init__(self, least, most):
        pass

    def problem(self, form):
        return ""


class MemberBook:
    def has(self, name):
        return False

    def add(self, form):
        return 0

    def count(self):
        return 0


# The old sign-up: rules, members, steps and audit in one place.
class SignUp:
    def __init__(self, book, audit):
        self._audit = audit
        self._members = []
        self._steps = []

    def add_rule(self, rule):
        pass  # the rules are still written into join

    def add_step(self, step):
        self._steps.append(step)

    def join(self, form):
        # rules
        if len(form.name) < 3:
            self._audit.write(f"refuse {form.name} short")
            return "refused short"
        if form.age < 12:
            self._audit.write(f"refuse {form.name} young")
            return "refused young"
        if form.age > 80:
            self._audit.write(f"refuse {form.name} old")
            return "refused old"
        for member in self._members:
            if member.name == form.name:
                self._audit.write(f"refuse {form.name} taken")
                return "refused taken"
        # account
        self._members.append(form)
        number = len(self._members)
        self._audit.write(f"join {form.name} {number}")
        # welcome
        for step in self._steps:
            step.run(number, form)
        return f"member {number}"

    def retry(self):
        return 0


# ---- The program around your classes. ----
class PlanRule(Rule):
    def __init__(self, plan):
        self.plan = plan

    def problem(self, form):
        return "full" if form.plan == self.plan else ""


class LoudStep(Step):
    def __init__(self, part, broken):
        self.part, self.broken = part, broken

    def name(self):
        return self.part

    def run(self, number, form):
        if self.part in self.broken:
            raise RuntimeError(self.part + " is down")
        print(self.part, form.name, number)


class LoudAudit(Audit):
    def __init__(self, broken):
        self.broken = broken

    def write(self, line):
        if "audit" in self.broken:
            raise RuntimeError("audit is down")
        print("audit:", line)


def main():
    broken = set()
    book, audit = MemberBook(), LoudAudit(broken)
    desks = {"gate": SignUp(book, audit), "web": SignUp(book, audit)}
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "rule":
            if a[1] == "name":
                rule = NameRule(int(a[2]))
            elif a[1] == "age":
                rule = AgeRule(int(a[2]), int(a[3]))
            else:
                rule = PlanRule(a[2])
            desks[a[0]].add_rule(rule)
        elif name == "step":
            desks[a[0]].add_step(LoudStep(a[1], broken))
        elif name == "break":
            broken.add(a[0])
        elif name == "mend":
            broken.discard(a[0])
        elif name == "join":
            print(desks[a[0]].join(Form(a[1], int(a[2]), a[3])))
        elif name == "retry":
            print(desks[a[0]].retry())
        else:
            print(book.count())


main()
