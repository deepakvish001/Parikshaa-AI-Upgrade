class Clock:
    def now(self):
        raise NotImplementedError


class Question:
    def check(self, answer):
        raise NotImplementedError


class ChoiceQuestion(Question):
    def __init__(self, right, marks, penalty):
        self.right, self.marks, self.penalty = right, marks, penalty

    def check(self, answer):
        return self.marks if answer == self.right else -self.penalty


class RangeQuestion(Question):
    def __init__(self, low, high, marks):
        self.low, self.high, self.marks = low, high, marks

    def check(self, answer):
        return self.marks if answer.isdigit() and self.low <= int(answer) <= self.high else 0


class Section:
    def __init__(self, name, minutes):
        self.name, self.minutes, self.ids = name, minutes, []


class Sitting:
    """One student's way through the sections."""

    def __init__(self, sections, now):
        self._sections, self._at = sections, 0
        self.began = now
        self.answers = {}

    def section(self, now):
        while self._at < len(self._sections) and now >= self.began + self._sections[self._at].minutes:
            self.began += self._sections[self._at].minutes
            self._at += 1
        return self._sections[self._at] if self._at < len(self._sections) else None

    def leave(self, now):
        self._at += 1
        self.began = now


class Exam:
    def __init__(self, clock):
        self._clock = clock
        self._sections = []
        self._questions = {}
        self._sittings = {}

    def add_section(self, name, minutes):
        if self._sittings or any(s.name == name for s in self._sections):
            return False
        self._sections.append(Section(name, minutes))
        return True

    def add_question(self, section, id, question):
        home = next((s for s in self._sections if s.name == section), None)
        if self._sittings or home is None or id in self._questions:
            return False
        home.ids.append(id)
        self._questions[id] = question
        return True

    def start(self, student):
        if student in self._sittings or not self._sections:
            return False
        self._sittings[student] = Sitting(self._sections, self._clock.now())
        return True

    def _section_of(self, student):
        sitting = self._sittings.get(student)
        return sitting.section(self._clock.now()) if sitting else None

    def answer(self, student, id, text):
        section = self._section_of(student)
        if section is None or id not in section.ids:
            return False
        self._sittings[student].answers[id] = text
        return True

    def next(self, student):
        if self._section_of(student) is None:
            return False
        self._sittings[student].leave(self._clock.now())
        return True

    def replace_question(self, id, question):
        if id not in self._questions:
            return False
        self._questions[id] = question
        return True

    def open_section(self, student):
        if student not in self._sittings:
            return "absent"
        section = self._section_of(student)
        return section.name if section else "done"

    def minutes_left(self, student):
        section = self._section_of(student)
        return self._sittings[student].began + section.minutes - self._clock.now() if section else 0

    def _marks(self, answers, section):
        return max(0, sum(self._questions[i].check(answers[i]) for i in section.ids if i in answers
                          and isinstance(self._questions[i], (ChoiceQuestion, RangeQuestion))))

    def report(self, student):
        if self.open_section(student) != "done":
            return []
        answers = self._sittings[student].answers
        marks = [self._marks(answers, s) for s in self._sections]
        return marks + [sum(marks)]

    def ranking(self):
        done = [s for s in self._sittings if self.open_section(s) == "done"]
        return sorted(done, key=lambda s: (-self.report(s)[-1], self._sittings[s].began, s))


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
