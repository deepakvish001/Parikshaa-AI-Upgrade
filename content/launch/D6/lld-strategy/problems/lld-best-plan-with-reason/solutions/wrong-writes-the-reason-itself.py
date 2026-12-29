class Usage:
    def __init__(self, minutes, gigs):
        self.minutes, self.gigs = minutes, gigs


class Quote:
    def __init__(self, price, reason):
        self.price, self.reason = price, reason


class Plan:
    def quote(self, usage):
        raise NotImplementedError


class PayPerUse(Plan):
    def __init__(self, per_minute, per_gig):
        self._per_minute, self._per_gig = per_minute, per_gig

    def quote(self, usage):
        price = usage.minutes * self._per_minute + usage.gigs * self._per_gig
        return Quote(price, f"counted {usage.minutes} minutes and {usage.gigs} gb")


class Pack(Plan):
    def __init__(self, price, minutes, gigs):
        self._price, self._minutes, self._gigs = price, minutes, gigs

    def quote(self, usage):
        minutes, gigs = self._minutes - usage.minutes, self._gigs - usage.gigs
        if minutes < 0 or gigs < 0:
            return None
        return Quote(self._price, f"unused {minutes} minutes and {gigs} gb")


class Adviser:
    def __init__(self):
        self._plans = {}

    def add(self, name, plan):
        if name in self._plans:
            return False
        self._plans[name] = plan
        return True

    def remove(self, name):
        return self._plans.pop(name, None) is not None

    def advise(self, usage):
        winner, best = "", None
        for name, plan in self._plans.items():
            quote = plan.quote(usage)
            if quote is not None and (best is None or quote.price < best.price):
                winner, best = name, quote
        if best is None:
            return "none"
        reason = f"counted {usage.minutes} minutes and {usage.gigs} gb"
        if isinstance(self._plans[winner], Pack):
            reason = best.reason
        return f"{winner} {best.price} {reason}"


# ---- The program around your classes. ----
class Trial(Plan):
    def __init__(self, price):
        self.price, self.asked = price, 0

    def quote(self, usage):
        self.asked += 1
        return Quote(self.price, f"asked {self.asked} times")


def main():
    adviser = Adviser()
    kinds = {"use": PayPerUse, "pack": Pack, "trial": Trial}
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "advise":
            print(adviser.advise(Usage(int(a[0]), int(a[1]))))
        elif name == "remove":
            print("removed" if adviser.remove(a[0]) else "unknown")
        else:
            plan = kinds[name](*[int(x) for x in a[1:]])
            print("added" if adviser.add(a[0], plan) else "taken")


main()
