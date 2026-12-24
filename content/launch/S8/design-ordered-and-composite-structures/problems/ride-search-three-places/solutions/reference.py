import sys


class RideSearch:
    def __init__(self):
        self.rides = {}
        self.best = {}

    def ride(self, place):
        total = self.rides.get(place, 0) + 1
        self.rides[place] = total
        for end in range(1, len(place) + 1):
            top = self.best.setdefault(place[:end], [])
            if place in top:
                top.remove(place)
            at = 0
            while at < len(top) and self.rides[top[at]] > total:
                at += 1
            top.insert(at, place)
            del top[3:]
        return total  # viz: ride

    def suggest(self, prefix):
        found = list(self.best.get(prefix, []))
        return found  # viz: ask


def main():
    data = sys.stdin.read().split()
    search = RideSearch()
    for i in range(int(data[0])):
        op, word = data[1 + 2 * i], data[2 + 2 * i]
        if op == "R":
            print(search.ride(word))
        else:
            print(" ".join(search.suggest(word)) or "-")


main()
