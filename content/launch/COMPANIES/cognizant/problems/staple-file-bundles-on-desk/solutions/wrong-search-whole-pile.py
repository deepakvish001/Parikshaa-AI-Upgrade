import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, c = data[0], data[1]
    pile = []
    for pages in data[2:2 + n]:
        pile.append(pages)
        changed = True
        while changed:
            changed = False
            for i in range(len(pile) - 1):
                if pile[i] <= pile[i + 1] and pile[i] + pile[i + 1] <= c:
                    pile[i:i + 2] = [pile[i] + pile[i + 1]]
                    changed = True
                    break
    print(len(pile))
    print(*pile)


main()
