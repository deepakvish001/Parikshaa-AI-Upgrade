import sys


def main():
    words = iter(sys.stdin.read().split())

    def num():
        return int(next(words))

    def shelves():
        return [num() for _ in range(num())]

    s, q = num(), num()
    used = [0] * s
    for _ in range(q):
        kind = next(words)
        if kind in ("W", "I"):
            for chosen in (shelves(), shelves()):
                for x in chosen:
                    used[x] += 1
            print("W ok" if kind == "W" else "I together")
        elif kind == "T":
            busy, want = shelves(), shelves()
            free = all(x not in busy for x in want)
            if free:
                for x in want:
                    used[x] += 1
            print("T true" if free else "T false")
        else:
            num()
            shelves()
            print("E thrown")
    print(*used)


main()
