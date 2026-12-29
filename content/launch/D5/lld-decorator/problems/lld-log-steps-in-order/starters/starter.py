class Log:
    def write(self, text):
        raise NotImplementedError


class Tagged(Log):
    def __init__(self, next_log, tag):
        pass  # TODO

    def write(self, text):
        pass


class Numbered(Log):
    def __init__(self, next_log):
        pass

    def write(self, text):
        pass


class Short(Log):
    def __init__(self, next_log, limit):
        pass

    def write(self, text):
        pass


class Skipping(Log):
    def __init__(self, next_log, word):
        pass

    def write(self, text):
        pass


class LogPlan:
    def add(self, step):
        pass

    def build(self, screen):
        return screen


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
