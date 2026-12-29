class Question:
    def points_for(self, text):
        raise NotImplementedError


class OneChoice(Question):
    def __init__(self, marks, right):
        self.marks = marks
        self.right = right

    def points_for(self, text):
        return 0  # TODO: the marking still sits in Quiz.mark


class NumberAnswer(Question):
    def __init__(self, marks, low, high):
        self.marks = marks
        self.low = low
        self.high = high

    def points_for(self, text):
        return 0


class ManyChoice(Question):
    def __init__(self, marks, right):
        pass  # new

    def points_for(self, text):
        return 0


class Quiz:
    def __init__(self):
        self.questions = {}
        self.points = {}  # (student, id) -> points of the last answer
        self.totals = {}  # student -> running total

    def add_question(self, id, question, penalty):
        if id in self.questions:
            return False
        self.questions[id] = question  # new: the penalty
        return True

    def replace_question(self, id, question):
        return False  # new

    def mark(self, question, text):
        if isinstance(question, OneChoice):
            return question.marks if text == question.right else 0
        if isinstance(question, NumberAnswer):
            if text.isdigit() and question.low <= int(text) <= question.high:
                return question.marks
        return 0

    def answer(self, student, id, text):
        if id not in self.questions:
            return False
        got = self.mark(self.questions[id], text)
        before = self.points.get((student, id), 0)
        self.totals[student] = self.totals.get(student, 0) - before + got
        self.points[(student, id)] = got
        return True

    def clear(self, student, id):
        return False  # new

    def score(self, student):
        return self.totals.get(student, 0)

    def ranking(self):
        return sorted(self.totals, key=lambda name: (-self.totals[name], name))


# ---- The program around your classes. ----
class LengthAnswer(Question):
    def __init__(self, marks, size):
        self.marks, self.size = marks, size

    def points_for(self, text):
        return self.marks if len(text) == self.size else 0


def question(a):
    if a[0] == "one":
        return OneChoice(int(a[1]), a[2])
    if a[0] == "number":
        return NumberAnswer(int(a[1]), int(a[2]), int(a[3]))
    if a[0] == "many":
        return ManyChoice(int(a[1]), a[2])
    return LengthAnswer(int(a[1]), int(a[2]))


def main():
    quiz = Quiz()
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "new":
            quiz = Quiz()
        elif name == "score":
            print(quiz.score(a[0]))
        elif name == "ranking":
            print(" ".join(quiz.ranking()) or "-")
        else:
            if name == "add":
                done = quiz.add_question(a[0], question(a[2:]), int(a[1]))
            elif name == "replace":
                done = quiz.replace_question(a[0], question(a[1:]))
            elif name == "answer":
                done = quiz.answer(a[0], a[1], a[2])
            else:
                done = quiz.clear(a[0], a[1])
            print("yes" if done else "no")


main()
