class Mediator:
    def changed(self, name):
        raise NotImplementedError


class Rule:
    def allows(self, value):
        raise NotImplementedError


class Field:
    def __init__(self, name, mediator):
        pass  # TODO

    def name(self):
        return ""

    def value(self):
        return ""

    def enabled(self):
        return False

    def set_value(self, value):
        return False

    def set_enabled(self, on):
        pass


class Form(Mediator):
    def add_field(self, name):
        return False

    def field(self, name):
        return Field(name, self)

    def add_rule(self, target, source, rule):
        return False

    def changed(self, name):
        pass


# ---- The program around your classes. ----
class Is(Rule):
    def __init__(self, word):
        self.word = word

    def allows(self, value):
        return value == self.word


class IsNot(Is):
    def allows(self, value):
        return value != self.word


class Notebook(Mediator):
    probe = None

    def changed(self, name):
        print("told", state(self.probe))


def state(field):
    return (field.value() or "-") + (" on" if field.enabled() else " off")


def show(form, names):
    row = [n + "=" + ((form.field(n).value() or "-") if form.field(n).enabled() else "off") for n in names]
    return " ".join(row) or "-"


def main():
    forms, names, k = [Form(), Form()], [[], []], 0
    book = Notebook()
    probe = book.probe = Field("probe", book)
    for _ in range(int(input())):
        c, *a = input().split()
        form = forms[k]
        if c == "form":
            k = int(a[0]) - 1
        elif c == "show":
            print(show(form, names[k]))
        elif c in ("probe_on", "probe_off"):
            probe.set_enabled(c == "probe_on")
            print(state(probe))
        else:
            if c == "field":
                ok = form.add_field(a[0])
                if a[0] not in names[k]:
                    names[k].append(a[0])
            elif c == "set":
                ok = form.field(a[0]).set_value(a[1])
            elif c == "clear":
                ok = form.field(a[0]).set_value("")
            elif c == "probe_set":
                ok = probe.set_value(a[0])
            elif c == "probe_clear":
                ok = probe.set_value("")
            else:
                ok = form.add_rule(a[0], a[1], Is(a[2]) if c == "is" else IsNot(a[2] if c == "not" else ""))
            print("yes" if ok else "no")


main()
