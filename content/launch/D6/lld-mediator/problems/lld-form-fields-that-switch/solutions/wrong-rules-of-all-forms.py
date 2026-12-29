class Mediator:
    def changed(self, name):
        raise NotImplementedError


class Rule:
    def allows(self, value):
        raise NotImplementedError


class Field:
    def __init__(self, name, mediator):
        self._name = name
        self._mediator = mediator
        self._value = ""
        self._enabled = True

    def name(self):
        return self._name

    def value(self):
        return self._value

    def enabled(self):
        return self._enabled

    def set_value(self, value):
        if not self._enabled:
            return False
        self._keep(value)
        return True

    def set_enabled(self, on):
        self._enabled = on
        if not on:
            self._keep("")

    def _keep(self, value):
        if value != self._value:
            self._value = value
            self._mediator.changed(self._name)


class Form(Mediator):
    def __init__(self):
        self._fields = {}
        self._rules = Form._shared

    _shared = []

    def add_field(self, name):
        if name in self._fields:
            return False
        self._fields[name] = Field(name, self)
        return True

    def field(self, name):
        return self._fields[name]

    def add_rule(self, target, source, rule):
        order = list(self._fields)
        if target not in order or source not in order[:order.index(target)]:
            return False
        self._rules.append((target, source, rule))
        self._refresh(target)
        return True

    def changed(self, name):
        for target, source, _ in self._rules:
            if source == name:
                self._refresh(target)

    def _refresh(self, name):
        on = all(rule.allows(self._fields[source].value())
                 for target, source, rule in self._rules if target == name)
        self._fields[name].set_enabled(on)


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
