import sys


# Write the decorator memo(fn) here. ~ def memo(fn): ~     return fn
def memo(fn):
    cache = {}

    def wrapper(*args):
        key = tuple(sorted(args))
        if key not in cache:
            cache[key] = fn(*args)
        return cache[key]

    return wrapper


runs = {"ways": 0, "fare": 0, "bay": 0}


@memo
def ways(n):
    runs["ways"] += 1
    if n <= 1:
        return 1
    return (ways(n - 1) + ways(n - 2)) % 10


@memo
def fare(a, b):
    runs["fare"] += 1
    if a == b:
        return 0
    return 7 * abs(a - b) + a


@memo
def bay(n):
    runs["bay"] += 1
    if n % 7 == 3:
        raise ValueError("closed")
    return n % 5


def main():
    rows = sys.stdin.read().split("\n")
    table = {"W": ways, "F": fare, "B": bay}
    for i in range(1, int(rows[0]) + 1):
        part = rows[i].split()
        try:
            answer = table[part[0]](*map(int, part[1:]))
        except ValueError:
            answer = "closed"
        print(answer, runs["ways"], runs["fare"], runs["bay"])


main()
