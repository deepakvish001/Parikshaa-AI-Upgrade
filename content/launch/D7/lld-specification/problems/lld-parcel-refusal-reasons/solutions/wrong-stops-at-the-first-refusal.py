class Parcel:
    def __init__(self, weight, length, value):
        self._facts = {"weight": weight, "length": length, "value": value}

    def get(self, field):
        return self._facts[field]


class Rule:
    def reasons(self, parcel):
        raise NotImplementedError


def each_once(lists):
    words = []
    for part in lists:
        for word in part:
            if word not in words:
                words.append(word)
    return words


class AtMost(Rule):
    def __init__(self, field, limit, reason):
        self._field, self._limit, self._reason = field, limit, reason

    def reasons(self, parcel):
        return [] if parcel.get(self._field) <= self._limit else [self._reason]


class Every(Rule):
    def __init__(self, rules):
        self._rules = list(rules)

    def reasons(self, parcel):
        for rule in self._rules:
            words = each_once([rule.reasons(parcel)])
            if words:
                return words
        return []


class OneOf(Rule):
    def __init__(self, rules):
        self._rules = list(rules)

    def reasons(self, parcel):
        parts = [rule.reasons(parcel) for rule in self._rules]
        return each_once(parts) if all(parts) else []


class Not(Rule):
    def __init__(self, rule, reason):
        self._rule, self._reason = rule, reason

    def reasons(self, parcel):
        return [] if self._rule.reasons(parcel) else [self._reason]


# ---- The program around your classes. ----
class Notice(Rule):
    def __init__(self):
        self.board = []

    def reasons(self, parcel):
        return self.board


def main():
    parcel, rules = Parcel(0, 0, 0), {}
    for _ in range(int(input())):
        word, *a = input().split()
        if word == "parcel":
            parcel = Parcel(int(a[0]), int(a[1]), int(a[2]))
        elif word == "most":
            rules[a[0]] = AtMost(a[1], int(a[2]), a[3])
        elif word in ("every", "oneof"):
            rules[a[0]] = (Every if word == "every" else OneOf)([rules[r] for r in a[2:]])
        elif word == "not":
            rules[a[0]] = Not(rules[a[1]], a[2])
        elif word == "notice":
            rules[a[0]] = Notice()
        elif word == "put":
            rules[a[0]].board.append(a[1])
        elif word == "wipe":
            rules[a[0]].board.clear()
        else:
            answer = rules[a[0]].reasons(parcel)
            print(*(answer or ["-"]))
            answer.clear()


main()
