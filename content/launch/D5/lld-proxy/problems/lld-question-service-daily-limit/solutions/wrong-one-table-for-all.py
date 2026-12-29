class Answers:
    def ask(self, user, question):
        raise NotImplementedError


class Clock:
    def today(self):
        raise NotImplementedError


class LimitedAnswers(Answers):
    def __init__(self, real, clock, limit):
        self._real = real
        self._clock = clock
        self._limit = limit
        self._day = clock.today()
        self._used = LimitedAnswers.__dict__.get("shared")
        if self._used is None:
            LimitedAnswers.shared = self._used = {}
        self._refused = {}

    def _counts(self):
        """The counted calls of today."""
        day = self._clock.today()
        if day != self._day:
            self._day = day
            self._used = {}
        return self._used

    def ask(self, user, question):
        counts = self._counts()
        if counts.get(user, 0) >= self._limit:
            self._refused[user] = self._refused.get(user, 0) + 1
            return "limit"
        reply = self._real.ask(user, question)
        if reply != "busy":
            counts[user] = counts.get(user, 0) + 1
        return reply

    def used(self, user):
        return self._counts().get(user, 0)

    def refused(self, user):
        return self._refused.get(user, 0)

    def top_users(self, k):
        counts = self._counts()
        return sorted(counts, key=lambda user: (-counts[user], user))[:k]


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
