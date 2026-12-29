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
        pass  # TODO

    def quote(self, usage):
        return None


class Pack(Plan):
    def __init__(self, price, minutes, gigs):
        pass

    def quote(self, usage):
        return None


class Adviser:
    def add(self, name, plan):
        return False

    def remove(self, name):
        return False

    def advise(self, usage):
        return ""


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
