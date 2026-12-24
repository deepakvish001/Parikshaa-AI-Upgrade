import sys


def best_joy(joy):
    # joy is a list of [swing, puppet, chaat], one for each day.
    best = [0, 0, 0]
    for swing, puppet, chaat in joy:
        a, b, c = best
        best = [swing + max(b, c), puppet + max(a, c), chaat + max(a, b)]  # viz: day
    return max(best)


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(best_joy([data[1 + 3 * i:4 + 3 * i] for i in range(data[0])]))


main()
