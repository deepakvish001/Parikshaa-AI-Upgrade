class Result:
    # kind is "right", "wrong" or "closed".
    def __init__(self, kind, gained, score, lives, over):
        self.kind, self.gained = kind, gained
        self.score, self.lives, self.over = score, lives, over


class Presenter:
    def show(self, result):
        raise NotImplementedError


class Quiz:
    def __init__(self, key, lives):
        self._key, self._lives = key, lives
        self._at = self._score = 0
        self._last_right = False

    def answer(self, letter):
        if self._over():
            return self._result("closed", 0)
        right = self._key[self._at] == letter
        gained = (15 if self._last_right else 10) if right else 0
        self._score += gained
        self._lives -= 0 if right else 1
        self._last_right = right
        self._at += 1
        return self._result("right" if right else "wrong", gained)

    def _over(self):
        return self._at == len(self._key) or self._lives == 0

    def _result(self, kind, gained):
        if not hasattr(self, "_kept"):
            self._kept = Result(kind, gained, 0, 0, False)
        self._kept.__init__(kind, gained, self._score, self._lives, self._over())
        return self._kept


class EnglishPresenter(Presenter):
    def show(self, result):
        if result.kind == "closed":
            return f"the quiz is over, score {result.score}"
        if result.kind == "right":
            text = f"right, {result.gained} points, score {result.score}"
        else:
            text = f"wrong, {result.lives} {'life' if result.lives == 1 else 'lives'} left"
        return text + (f" - the end, score {result.score}" if result.over else "")


class HinglishPresenter(Presenter):
    def show(self, result):
        if result.kind == "closed":
            return f"quiz khatam hai, score {result.score}"
        if result.kind == "right":
            text = f"sahi, {result.gained} ank, score {result.score}"
        else:
            text = f"galat, {result.lives} jaan baaki"
        return text + (f" - samaapt, score {result.score}" if result.over else "")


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
