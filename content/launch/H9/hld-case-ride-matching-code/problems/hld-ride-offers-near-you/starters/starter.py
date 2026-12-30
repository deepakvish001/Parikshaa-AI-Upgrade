class Matcher:
    def __init__(self, reach, wait, fresh):
        # TODO: the settings, and what you remember of drivers, rides and offers
        pass

    def at(self, now, driver, x, y):
        pass

    def ask(self, now, ride, x, y):
        return []

    def yes(self, now, driver, ride):
        return False

    def no(self, now, driver, ride):
        return []

    def done(self, now, driver):
        pass

    def tick(self, now):
        return []


# ---- The program around your class. ----
def show(now, offers):
    for ride, driver in offers:
        print(now, ride, "nobody" if driver is None else f"offered {driver}")


def main():
    q = int(input())
    matcher = Matcher(*[int(v) for v in input().split()])
    clock = -1
    for _ in range(q - 1):
        word, *rest = input().split()
        now, *rest = [int(v) for v in rest]
        while clock < now:
            clock += 1
            show(clock, matcher.tick(clock))
        if word == "at":
            matcher.at(now, *rest)
        elif word == "ask":
            show(now, matcher.ask(now, *rest))
        elif word == "no":
            show(now, matcher.no(now, *rest))
        elif word == "done":
            matcher.done(now, *rest)
        else:
            driver, ride = rest
            print(now, ride, "taken" if matcher.yes(now, driver, ride) else "late", driver)


main()
