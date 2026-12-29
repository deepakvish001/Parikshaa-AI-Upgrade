class Result:
    # kind is "right", "wrong" or "closed".
    def __init__(self, kind, gained, score, lives, over):
        self.kind, self.gained = kind, gained
        self.score, self.lives, self.over = score, lives, over


class Presenter:
    def show(self, result):
        raise NotImplementedError


class OldQuiz:
    # The old quiz. It works, but its rules read the words of the screen.
    def __init__(self, key, lives):
        self.key, self.lives = key, lives
        self.at = self.score = 0
        self.last = ""

    def answer(self, letter):
        if self.at == len(self.key) or self.lives == 0:
            return f"the quiz is over, score {self.score}"
        if self.key[self.at] == letter:
            gained = 15 if self.last.startswith("right") else 10
            self.score += gained
            self.last = f"right, {gained} points, score {self.score}"
        else:
            self.lives -= 1
            self.last = f"wrong, {self.lives} {'life' if self.lives == 1 else 'lives'} left"
        self.at += 1
        if self.at == len(self.key) or self.lives == 0:
            self.last += f" - the end, score {self.score}"
        return self.last


class Quiz:
    def __init__(self, key, lives):
        pass  # TODO

    def answer(self, letter):
        return Result("closed", 0, 0, 0, True)


class EnglishPresenter(Presenter):
    def show(self, result):
        return ""


class HinglishPresenter(Presenter):
    def show(self, result):
        return ""


# ---- The program around your classes. ----
class CodePresenter(Presenter):
    def show(self, result):
        over = "yes" if result.over else "no"
        return f"{result.kind} {result.gained} {result.score} {result.lives} {over}"


def main():
    presenters = {"en": EnglishPresenter(), "hi": HinglishPresenter(), "code": CodePresenter()}
    chosen = presenters["en"]
    quizzes, first = [], []
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "quiz":
            quizzes.append(Quiz(a[0], int(a[1])))
            first.append(None)
        elif name == "say":
            chosen = presenters[a[0]]
        else:
            i = int(a[0]) - 1
            if name == "again":
                print(chosen.show(first[i]) if first[i] else "-")
                continue
            result = quizzes[i].answer(a[1])
            first[i] = first[i] or result
            for presenter in presenters.values() if name == "all" else [chosen]:
                print(presenter.show(result))


main()
