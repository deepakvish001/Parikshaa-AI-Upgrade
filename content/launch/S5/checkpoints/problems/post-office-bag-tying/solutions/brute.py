import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    pile = []
    for grade in data[1:]:
        pile = pile + [grade]
        while len(pile) >= 2 and pile[-2] == pile[-1]:
            pile = pile[:-2] + [pile[-1] + 1]
    print(len(pile))
    print(*pile)


main()
