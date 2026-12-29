class Step:
    def order(self):
        raise NotImplementedError

    def apply(self, text):
        raise NotImplementedError


class HideWord(Step):
    def __init__(self, order, word):
        pass  # TODO

    def order(self):
        return 0

    def apply(self, text):
        return ""


class KeepFirst(Step):
    def __init__(self, order, limit):
        pass

    def order(self):
        return 0

    def apply(self, text):
        return ""


class Pipeline:
    def add_step(self, step):
        pass  # there is no place for it yet

    def run(self, text):
        words = text.split(" ")
        for i in range(len(words)):
            if words[i] == "secret":
                words[i] = "******"
        return " ".join(words[:8])

    def run_up_to(self, order, text):
        return self.run(text)

    def remove_steps(self, order):
        return 0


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
