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
    if x == 0:
        return
    for can in cans:
        yield can
        x -= 1
        if x == 0:
            return


def build(source, stations):
    kinds = {"add": add, "over": over, "every": every, "first": first}
    kept = []

    def replay():
        at = 0
        while True:
            if at == len(kept):
                can = next(source, None)
                if can is None:
                    return
                kept.append(can)
            yield kept[at]
            at += 1

    def results():
        given = 0
        while True:
            line = replay()
            for name, x in stations:
                line = kinds[name](line, x)
            for _ in range(given):
                next(line)
            can = next(line, None)
            if can is None:
                return
            given += 1
            yield can

    return results()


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
