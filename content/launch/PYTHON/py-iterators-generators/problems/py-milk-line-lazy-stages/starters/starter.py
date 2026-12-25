import sys


# Write your station generators here.
def build(source, stations):
    return iter(())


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
