import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, k = data[0], data[1]
    a = data[2:2 + n]
    w = [0] + data[2 + n:]
    states = {(0, 0): 0}
    for colour in a:
        fresh = {}
        for (x, y), cost in states.items():
            if colour in (x, y):
                options = [((x, y), cost)]
            else:
                options = [(tuple(sorted((colour, y))), cost + w[colour]), (tuple(sorted((colour, x))), cost + w[colour])]
            for key, value in options:
                if value < fresh.get(key, 10 ** 30):
                    fresh[key] = value
        states = fresh
    print(min(states.values()))


main()
