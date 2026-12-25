import sys


stub # Write Desk, Lab, Scan, Pharmacy, Insurance and Tax here.
class Desk:
    def total(self, log):
        return 0
class Lab(Desk):
    pass
class Scan(Lab):
    pass
class Pharmacy(Desk):
    pass
class Insurance(Desk):
    pass
class Tax(Desk):
    pass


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
