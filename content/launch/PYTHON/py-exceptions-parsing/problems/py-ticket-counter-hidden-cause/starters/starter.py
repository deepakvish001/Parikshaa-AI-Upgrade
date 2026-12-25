import sys


# Write the class BookingError and the function fare_for(fares, request) here.
class BookingError(Exception):
    pass
def fare_for(fares, request):
    return 0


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
