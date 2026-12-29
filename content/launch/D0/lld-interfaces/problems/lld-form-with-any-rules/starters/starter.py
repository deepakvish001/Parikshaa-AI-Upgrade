class Validator:
    def problem(self, text):
        raise NotImplementedError


class MinLength(Validator):
    def __init__(self, least):
        pass  # TODO

    def problem(self, text):
        return ""


class OnlyDigits(Validator):
    def problem(self, text):
        return ""


class OneOf(Validator):
    def __init__(self, words):
        pass

    def problem(self, text):
        return ""


class Form:
    def add_rule(self, field, validator):
        pass

    def check(self, values):
        return []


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
