import sys


def add(cans, x):
    for can in cans:
        yield can + x


def over(cans, x):
    for can in cans:
        if can > x:
            yield can


def every(cans, x):
    seen = 0
    for can in cans:
        seen += 1
        if seen % x == 0:
            yield can


def first(cans, x):
    for i, can in enumerate(cans):
        if i == x:
            break
        yield can


def build(source, stations):
    kinds = {"add": add, "over": over, "every": every, "first": first}
    for name, x in stations:
        source = kinds[name](source, x)
    return source


def main():
    words = sys.stdin.read().split()
    n, s, m = int(words[0]), int(words[1]), int(words[2])
    cans = [int(w) for w in words[3:3 + n]]
    rest = words[3 + n:]
    stations = [(rest[2 * i], int(rest[2 * i + 1])) for i in range(s)]
    pulled = [0]

    def source():
        for can in cans:
            pulled[0] += 1
            yield can

    out = build(source(), stations)
    for _ in range(m):
        print(next(out, -1), pulled[0])


main()
