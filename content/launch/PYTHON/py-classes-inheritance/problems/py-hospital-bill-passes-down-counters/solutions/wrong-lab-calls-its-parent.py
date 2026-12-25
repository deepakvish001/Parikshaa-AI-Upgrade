import sys


class Desk:
    def total(self, log):
        log.append("Desk")
        return 100


class Lab(Desk):
    def total(self, log):
        log.append("Lab+")
        x = Desk.total(self, log)
        log.append("Lab-")
        return x + 300


class Scan(Lab):
    def total(self, log):
        log.append("Scan+")
        x = super().total(log)
        log.append("Scan-")
        return x + 500


class Pharmacy(Desk):
    def total(self, log):
        log.append("Pharmacy+")
        x = super().total(log)
        log.append("Pharmacy-")
        return x + 150


class Insurance(Desk):
    def total(self, log):
        log.append("Insurance+")
        x = super().total(log)
        log.append("Insurance-")
        return x - x // 5


class Tax(Desk):
    def total(self, log):
        log.append("Tax+")
        x = super().total(log)
        log.append("Tax-")
        return x + x // 10


def main():
    rows = sys.stdin.read().split("\n")
    counters = {c.__name__: c for c in (Lab, Scan, Pharmacy, Insurance, Tax)}
    for row in rows[1:int(rows[0]) + 1]:
        parents = tuple(counters[name] for name in row.split()[1:]) or (Desk,)
        try:
            visit = type("Visit", parents, {})
        except TypeError:
            print("impossible")
            continue
        log = []
        money = visit().total(log)
        print(" ".join(log))
        print(money)


main()
