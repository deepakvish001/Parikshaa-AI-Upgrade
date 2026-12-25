import sys


class RoundTrip:
    def __init__(self, stations):
        self.stations = stations
        self.step = 0

    def __iter__(self):
        return self

    def __next__(self):
        n = len(self.stations)
        if self.step >= 2 * n - 1:
            self.step = 0
            raise StopIteration
        i = self.step
        self.step += 1
        return self.stations[i if i < n else 2 * n - 2 - i]


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    stations = data[2:2 + n]
    trains = {"1": RoundTrip(stations), "2": RoundTrip(stations)}
    same = all(isinstance(t, RoundTrip) and iter(t) is t for t in trains.values())
    print("yes" if same else "no")
    for which in data[2 + n:2 + n + q]:
        try:
            print(next(trains[which]))
        except StopIteration:
            print("end")


main()
