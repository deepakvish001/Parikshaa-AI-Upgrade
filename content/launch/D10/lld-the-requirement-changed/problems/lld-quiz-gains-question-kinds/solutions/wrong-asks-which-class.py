class Question:
    def points_for(self, text):
        raise NotImplementedError


class OneChoice(Question):
    def __init__(self, marks, right):
        self._marks, self._right = marks, right

    def points_for(self, text):
        return self._marks if text == self._right else 0


class NumberAnswer(Question):
    def __init__(self, marks, low, high):
        self._marks, self._low, self._high = marks, low, high

    def points_for(self, text):
        return self._marks if text.isdigit() and self._low <= int(text) <= self._high else 0


class ManyChoice(Question):
    def __init__(self, marks, right):
        self._marks, self._right = marks, set(right)

    def points_for(self, text):
        chosen = set(text)
        if not chosen <= self._right:
            return 0
        return self._marks * len(chosen) // len(self._right)


class Quiz:
    def __init__(self):
        self._questions = {}
        self._penalties = {}
        self._answers = {}  # student -> {id: text}

    def add_question(self, id, question, penalty):
        if id in self._questions:
            return False
        self._questions[id] = question
        self._penalties[id] = penalty
        return True

    def replace_question(self, id, question):
        if id not in self._questions:
            return False
        self._questions[id] = question
        return True

    def answer(self, student, id, text):
        if id not in self._questions:
            return False
        self._answers.setdefault(student, {})[id] = text
        return True

    def clear(self, student, id):
        return self._answers.get(student, {}).pop(id, None) is not None

    def score(self, student):
        return sum(self._worth(id, text) for id, text in self._answers.get(student, {}).items())

    def ranking(self):
        return sorted(self._answers, key=lambda name: (-self.score(name), name))

    def _worth(self, id, text):
        question = self._questions[id]
        known = isinstance(question, (OneChoice, NumberAnswer, ManyChoice))
        points = question.points_for(text) if known else 0
        return points if points > 0 else -self._penalties[id]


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
