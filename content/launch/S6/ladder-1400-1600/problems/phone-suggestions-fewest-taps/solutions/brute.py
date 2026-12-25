import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    people = [(data[1 + 2 * i], int(data[2 + 2 * i])) for i in range(n)]
    out = []
    for name, calls in people:
        best = len(name) + 1
        for length in range(1, len(name) + 1):
            place = 1
            for other, more in people:
                if other.startswith(name[:length]) and (-more, other) < (-calls, name):
                    place += 1
            if place <= 3:
                best = min(best, length + place)
        out.append(best)
    print(*out)


main()
