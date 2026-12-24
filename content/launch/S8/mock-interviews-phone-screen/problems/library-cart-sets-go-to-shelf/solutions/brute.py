import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    need = [0] + [int(x) for x in data[2:2 + m]]
    pile = []
    for s in data[2 + m:]:
        s = int(s)
        pile.append(s)
        k = need[s]
        if len(pile) >= k and set(pile[-k:]) == {s}:
            del pile[-k:]
    print(len(pile))
    if pile:
        print(*pile)


main()
