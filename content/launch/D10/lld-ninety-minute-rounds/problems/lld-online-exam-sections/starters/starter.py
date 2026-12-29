class Clock:
    def now(self):
        raise NotImplementedError


class Question:
    def check(self, answer):
        raise NotImplementedError


class ChoiceQuestion(Question):
    def __init__(self, right, marks, penalty):
        pass  # TODO

    def check(self, answer):
        return 0


class RangeQuestion(Question):
    def __init__(self, low, high, marks):
        pass

    def check(self, answer):
        return 0


class Exam:
    def __init__(self, clock):
        pass

    def add_section(self, name, minutes):
        return False

    def add_question(self, section, id, question):
        return False

    def start(self, student):
        return False

    def answer(self, student, id, text):
        return False

    def next(self, student):
        return False

    def replace_question(self, id, question):
        return False

    def open_section(self, student):
        return ""

    def minutes_left(self, student):
        return 0

    def report(self, student):
        return []

    def ranking(self):
        return []


# ---- The program around your classes. ----
class HandClock(Clock):
    minute = 0

    def now(self):
        return self.minute


class Essay(Question):
    def __init__(self, most):
        self.most = most

    def check(self, answer):
        return min(self.most, len(answer))


def question(kind, *a):
    if kind == "choice":
        return ChoiceQuestion(a[0], int(a[1]), int(a[2]))
    return RangeQuestion(*map(int, a)) if kind == "range" else Essay(int(a[0]))


def main():
    clock = HandClock()
    exams = {"main": Exam(clock)}
    e = exams["main"]
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "exam":
            if a[0] not in exams:
                exams[a[0]] = Exam(clock)
            e = exams[a[0]]
        elif name == "pass":
            clock.minute += int(a[0])
        elif name == "where":
            print(e.open_section(a[0]), e.minutes_left(a[0]))
        elif name in ("report", "ranking"):
            print(*(getattr(e, name)(*a) or ["-"]))
        else:
            if name == "section":
                ok = e.add_section(a[0], int(a[1]))
            elif name == "add":
                ok = e.add_question(a[0], a[1], question(*a[2:]))
            elif name == "replace":
                ok = e.replace_question(a[0], question(*a[1:]))
            else:
                ok = getattr(e, name)(*a)
            print("yes" if ok else "no")


main()
