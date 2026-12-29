class Step:
    def order(self):
        raise NotImplementedError

    def apply(self, text):
        raise NotImplementedError


class HideWord(Step):
    def __init__(self, order, word):
        self._order, self._word = order, word

    def order(self):
        return self._order

    def apply(self, text):
        return " ".join("*" * len(w) if w == self._word else w for w in text.split(" "))


class KeepFirst(Step):
    def __init__(self, order, limit):
        self._order, self._limit = order, limit

    def order(self):
        return self._order

    def apply(self, text):
        return " ".join(text.split(" ")[:self._limit])


class Pipeline:
    def __init__(self):
        self._steps = []  # sorted by number, equal ones in the order of adding

    def add_step(self, step):
        self._steps.append(step)
        self._steps.sort(key=lambda s: s.order())

    def run(self, text):
        return self._through(self._steps, text)

    def run_up_to(self, order, text):
        return self._through([s for s in self._steps if s.order() <= order], text)

    def remove_steps(self, order):
        before = len(self._steps)
        self._steps = [s for s in self._steps if s.order() != order]
        return before - len(self._steps)

    def _through(self, steps, text):
        for step in steps:
            text = step.apply(text) if isinstance(step, (HideWord, KeepFirst)) else text
        return text


# ---- The program around your classes. ----
class FlipWords(Step):
    def __init__(self, order):
        self._order = order

    def order(self):
        return self._order

    def apply(self, text):
        return " ".join(reversed(text.split(" ")))


class CountWords(FlipWords):
    def apply(self, text):
        return f"{text} {len(text.split(' '))}"


def main():
    pipeline = Pipeline()
    for _ in range(int(input())):
        command, *a = input().split()
        if command == "new":
            pipeline = Pipeline()
        elif command == "hide":
            pipeline.add_step(HideWord(int(a[0]), a[1]))
        elif command == "keep":
            pipeline.add_step(KeepFirst(int(a[0]), int(a[1])))
        elif command == "flip":
            pipeline.add_step(FlipWords(int(a[0])))
        elif command == "count":
            pipeline.add_step(CountWords(int(a[0])))
        elif command == "remove":
            print(pipeline.remove_steps(int(a[0])))
        elif command == "run":
            print(pipeline.run(" ".join(a[1:])))
        else:
            print(pipeline.run_up_to(int(a[0]), " ".join(a[2:])))


main()
