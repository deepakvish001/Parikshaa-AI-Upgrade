import sys


stub


def main():
    lines = sys.stdin.read().split("\n")
    n, q = map(int, lines[0].split())
    cards = [MessCard(lines[k]) for k in range(1, n + 1)]
    for k in range(n + 1, n + q + 1):
        p = lines[k].split()
        if p[0] == "R":
            MessCard.rate = int(p[1])
            continue
        card = cards[int(p[1]) - 1]
        if p[0] == "E":
            card.eat()
        elif p[0] == "O":
            card.rate = int(p[2])
        elif p[0] == "D":
            card.__dict__.pop("rate", None)
        else:
            print(card.bill())
    for c in cards:
        print(c.name, c.plates, c.bill())


main()
