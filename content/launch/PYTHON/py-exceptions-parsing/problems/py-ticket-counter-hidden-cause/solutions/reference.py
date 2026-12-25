import sys


class BookingError(Exception):
    pass


def fare_for(fares, request):
    words = request.split()
    try:
        station, word = words[0], words[1]
    except IndexError as e:
        raise BookingError("short request") from e
    if len(words) > 2:
        raise BookingError("long request")
    try:
        fare = fares[station]
    except KeyError as e:
        raise BookingError("unknown station") from e
    try:
        seats = int(word)
    except ValueError as e:
        raise BookingError("bad seat count") from e
    if seats < 1:
        raise BookingError("no seats")
    return fare * seats


def main():
    rows = sys.stdin.read().split("\n")
    n, m = map(int, rows[0].split())
    fares = {}
    for row in rows[1:n + 1]:
        name, fare = row.split()
        fares[name] = int(fare)
    for row in rows[n + 1:n + 1 + m]:
        try:
            print(fare_for(fares, row))
        except BookingError as e:
            print(f"{e} <- {type(e.__cause__).__name__}")


main()
