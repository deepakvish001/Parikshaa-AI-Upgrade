import sys


# Write the class RoundTrip here: __init__(self, stations), __iter__ and __next__.
class RoundTrip:
    def __init__(self, stations):
        pass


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
