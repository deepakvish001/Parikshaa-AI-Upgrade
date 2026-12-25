import sys


def main():
    lines = sys.stdin.read().split("\n")
    n, q = map(int, lines[0].split())
    cards = [tuple(map(int, lines[i].split())) for i in range(1, n + 1)]
    kept = None
    for line in lines[n + 1:n + q + 1]:
        part = line.split()
        c = part[0]
        if c == "D":
            i = int(part[1]) - 1
            cards[i] = (cards[i][0], cards[i][1], cards[i][2] + int(part[2]))
        elif c == "M":
            i = int(part[1]) - 1
            cards[i] = (cards[i][0], int(part[2]), cards[i][2])
        elif c == "K":
            kept = cards[int(part[1]) - 1]
        elif c == "O":
            print("-" if kept is None else "%d %d %d" % kept)
        elif c == "S":
            print("%d %d %d" % cards[int(part[1]) - 1])
        else:
            top = max(card[2] for card in cards)
            print("%d %d %d" % sorted(card for card in cards if card[2] == top)[0])


main()
