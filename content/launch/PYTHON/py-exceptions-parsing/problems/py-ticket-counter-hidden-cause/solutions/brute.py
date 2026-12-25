import sys


class BookingError(Exception):
    pass


def fare_for(fares, request):
    words = [w for w in request.split(" ") if w != ""]
    message, cause = "", None
    if len(words) < 2:
        message, cause = "short request", IndexError()
    elif len(words) > 2:
        message = "long request"
    elif words[0] not in list(fares):
        message, cause = "unknown station", KeyError()
    else:
        try:
            seats = int(words[1])
        except ValueError:
            seats, message, cause = 0, "bad seat count", ValueError()
        if not message and seats <= 0:
            message = "no seats"
        if not message:
            return sum(fares[words[0]] for _ in range(1)) * seats
    error = BookingError(message)
    error.__cause__ = cause
    raise error


rows = sys.stdin.read().split("\n")
n, m = map(int, rows[0].split())
table = {}
for row in rows[1:n + 1]:
    name, fare = row.split()
    table[name] = int(fare)
for row in rows[n + 1:n + 1 + m]:
    try:
        print(fare_for(table, row))
    except BookingError as e:
        print(f"{e} <- {type(e.__cause__).__name__}")
