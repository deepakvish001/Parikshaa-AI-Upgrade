class Validator:
    def problem(self, text):
        raise NotImplementedError


class MinLength(Validator):
    def __init__(self, least):
        self._least = least

    def problem(self, text):
        return "short" if len(text) < self._least else ""


class OnlyDigits(Validator):
    def problem(self, text):
        return "" if all(letter in "0123456789" for letter in text) else "not-digits"


class OneOf(Validator):
    def __init__(self, words):
        self._words = list(words)

    def problem(self, text):
        return "" if text in self._words else "not-listed"


class Form:
    def __init__(self):
        self._rules = []

    def add_rule(self, field, validator):
        self._rules.append((field, validator))

    def check(self, values):
        found = []
        fields = list(dict.fromkeys(name for name, _ in self._rules))
        for field, validator in sorted(self._rules, key=lambda rule: fields.index(rule[0])):
            problem = validator.problem(values.get(field, ""))
            if problem:
                found.append(field + ":" + problem)
        return found


# ---- The program around your classes. ----
class Fresh(Validator):
    def __init__(self):
        self.seen = set()

    def problem(self, text):
        if text in self.seen:
            return "used"
        self.seen.add(text)
        return ""


def main():
    form, fresh, values, words = Form(), Fresh(), {}, []
    for _ in range(int(input())):
        name, *rest = input().split()
        if name == "new":
            form = Form()
        elif name == "min":
            form.add_rule(rest[0], MinLength(int(rest[1])))
        elif name == "digits":
            form.add_rule(rest[0], OnlyDigits())
        elif name == "oneof":
            words = rest[2:]
            form.add_rule(rest[0], OneOf(words))
        elif name == "extra":
            words.append(rest[0])
        elif name == "fresh":
            form.add_rule(rest[0], fresh)
        elif name == "set":
            values[rest[0]] = rest[1]
        elif name == "clear":
            values.clear()
        else:
            print(" ".join(form.check(values)) or "-")


main()
