class Answers:
    def ask(self, user, question):
        raise NotImplementedError


class Clock:
    def today(self):
        raise NotImplementedError


class LimitedAnswers(Answers):
    def __init__(self, real, clock, limit):
        pass  # TODO

    def ask(self, user, question):
        return ""

    def used(self, user):
        return 0

    def refused(self, user):
        return 0

    def top_users(self, k):
        return []


# ---- The program around your classes. ----
class Days(Clock):
    def __init__(self):
        self.day = 1

    def today(self):
        return self.day


class DoubtService(Answers):
    def __init__(self):
        self.busy = False
        self.reached = 0

    def ask(self, user, question):
        self.reached += 1
        return "busy" if self.busy else f"{user}/{question}"


def main():
    days, service, made = Days(), DoubtService(), {}
    for _ in range(int(input())):
        cmd, *a = input().split()
        if cmd == "limiter":
            made[a[0]] = LimitedAnswers(service, days, int(a[1]))
        elif cmd == "over":
            made[a[0]] = LimitedAnswers(made[a[2]], days, int(a[1]))
        elif cmd == "ask":
            print(made[a[0]].ask(a[1], a[2]))
        elif cmd == "used":
            print(made[a[0]].used(a[1]))
        elif cmd == "refused":
            print(made[a[0]].refused(a[1]))
        elif cmd == "top":
            print(" ".join(made[a[0]].top_users(int(a[1]))) or "-")
        elif cmd == "day":
            days.day += int(a[0])
        elif cmd == "busy":
            service.busy = a[0] == "on"
        else:
            print(service.reached)


main()
