import sys
import functools


# Write the decorator logged(fn) here. ~ def logged(fn): ~     return fn
def logged(fn):
    def wrapper(*args):
        print(f"-> {fn.__name__}({', '.join(map(str, args))})")
        try:
            value = fn(*args)
        except Exception:
            print(f"!! {fn.__name__}")
            raise
        print(f"<- {fn.__name__} {value}")
        return value

    wrapper.__name__ = fn.__name__
    return wrapper


@logged
def fare(km):
    """price of a ride in rupees"""
    if km < 0:
        raise ValueError("bad distance")
    return 10 + 2 * km


@logged
def seat(row, col):
    """label of a seat in the bus"""
    if row == 0 or col == 0:
        raise ValueError("bad seat")
    return f"{row}{'ABCD'[col - 1]}"


def main():
    rows = sys.stdin.read().split("\n")
    table = {"F": fare, "S": seat}
    for i in range(1, int(rows[0]) + 1):
        part = rows[i].split()
        if part[0] == "H":
            f = table[part[1]]
            print(f"{f.__name__}: {f.__doc__}")
            continue
        try:
            table[part[0]](*map(int, part[1:]))
        except ValueError:
            print("rejected")


main()
