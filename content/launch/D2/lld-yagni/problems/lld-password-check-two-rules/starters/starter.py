class PasswordRule:
    def __init__(self, name, priority, test):
        self.name, self.priority, self.test = name, priority, test


class RuleEngine:
    # Every rule by its name, for all the checkers.
    rules = {}

    def register(self, rule):
        self.rules[rule.name] = rule

    def first_failure(self, password):
        for rule in sorted(self.rules.values(), key=lambda r: r.priority):
            if not rule.test(password):
                return rule.name
        return None


class PasswordChecker:
    # TODO: name every problem, and let each checker have its own least
    def __init__(self, least):
        self._engine = RuleEngine()
        self._engine.register(PasswordRule("short", 1, lambda p: len(p) >= least))
        self._engine.register(PasswordRule("no-digit", 2, lambda p: any(c.isdigit() for c in p)))

    def problems(self, password):
        failure = self._engine.first_failure(password)
        return [failure] if failure else []

    def is_good(self, password):
        return self._engine.first_failure(password) is None


# ---- The program around your classes. ----
def main():
    pages = {}
    for _ in range(int(input())):
        command, name, word = input().split()
        if command == "page":
            pages[name] = PasswordChecker(int(word))
        elif command == "check":
            found = pages[name].problems(word)
            print(" ".join(found) or "-")
            found.append("seen")
        else:
            print("yes" if pages[name].is_good(word) else "no")


main()
