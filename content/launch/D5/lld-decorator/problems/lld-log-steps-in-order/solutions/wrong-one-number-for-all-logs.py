class Log:
    def write(self, text):
        raise NotImplementedError


class Tagged(Log):
    def __init__(self, next_log, tag):
        self._next, self._tag = next_log, tag

    def write(self, text):
        self._next.write(self._tag + ":" + text)


class Numbered(Log):
    def __init__(self, next_log):
        self._next, self._count = next_log, 0

    def write(self, text):
        Numbered.count = getattr(Numbered, "count", 0) + 1
        self._next.write(f"{Numbered.count}.{text}")


class Short(Log):
    def __init__(self, next_log, limit):
        self._next, self._limit = next_log, limit

    def write(self, text):
        self._next.write(text[:self._limit])


class Skipping(Log):
    def __init__(self, next_log, word):
        self._next, self._word = next_log, word

    def write(self, text):
        if self._word not in text:
            self._next.write(text)


class LogPlan:
    def __init__(self):
        self._steps = []

    def add(self, step):
        self._steps.append(step)

    def build(self, screen):
        log = screen
        for step in reversed(self._steps):
            log = step(log)
        return log


# ---- The program around your classes. ----
class Screen(Log):
    def __init__(self):
        self.texts = []

    def write(self, text):
        self.texts.append(text)


class Twice(Log):
    def __init__(self, next_log):
        self.next = next_log

    def write(self, text):
        self.next.write(text)
        self.next.write(text)


def main():
    plan, logs = LogPlan(), {}
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "tag":
            plan.add(lambda log, tag=a[0]: Tagged(log, tag))
        elif name == "number":
            plan.add(Numbered)
        elif name == "short":
            plan.add(lambda log, limit=int(a[0]): Short(log, limit))
        elif name == "skip":
            plan.add(lambda log, word=a[0]: Skipping(log, word))
        elif name == "twice":
            plan.add(Twice)
        elif name == "clear":
            plan = LogPlan()
        elif name == "build":
            screen = Screen()
            logs[a[0]] = (plan.build(screen), screen)
        else:
            log, screen = logs[a[0]]
            screen.texts.clear()
            log.write(a[1])
            print(" | ".join(screen.texts) or "-")


main()
