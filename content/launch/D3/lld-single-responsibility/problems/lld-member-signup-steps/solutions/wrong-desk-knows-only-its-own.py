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
        self._least = least

    def problem(self, form):
        return "short" if len(form.name) < self._least else ""


class AgeRule(Rule):
    def __init__(self, least, most):
        self._least, self._most = least, most

    def problem(self, form):
        if form.age < self._least:
            return "young"
        return "old" if form.age > self._most else ""


class MemberBook:
    def __init__(self):
        self._forms = {}

    def has(self, name):
        return name in self._forms

    def add(self, form):
        self._forms[form.name] = form
        return len(self._forms)

    def count(self):
        return len(self._forms)


class SignUp:
    def __init__(self, book, audit):
        self._book, self._audit = book, audit
        self._rules = []
        self._steps = []
        self._waiting = []

    def add_rule(self, rule):
        self._rules.append(rule)

    def add_step(self, step):
        self._steps.append(step)

    def join(self, form):
        problems = self._problems(form)
        if problems:
            self._note(f"refuse {form.name} {problems}")
            return f"refused {problems}"
        number = self._book.add(form)
        self._names.add(form.name)
        self._note(f"join {form.name} {number}")
        late = [step.name() for step in self._steps if not self._welcome(step, number, form)]
        return f"member {number}" + (" late " + " ".join(late) if late else "")

    def retry(self):
        before = self._waiting
        self._waiting = []
        for step, number, form in before:
            if self._works(step, number, form):
                self._note(f"done {step.name()} {form.name}")
            else:
                self._waiting.append((step, number, form))
        return len(before) - len(self._waiting)

    def _problems(self, form):
        words = [rule.problem(form) for rule in self._rules]
        self._names = getattr(self, "_names", set())
        if form.name in self._names:
            words.append("taken")
        return " ".join(w for w in words if w)

    def _welcome(self, step, number, form):
        if self._works(step, number, form):
            return True
        self._note(f"late {step.name()} {form.name}")
        self._waiting.append((step, number, form))
        return False

    def _works(self, step, number, form):
        try:
            step.run(number, form)
            return True
        except RuntimeError:
            return False

    def _note(self, line):
        try:
            self._audit.write(line)
        except RuntimeError:
            pass  # a lost line must not stop a sign-up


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
