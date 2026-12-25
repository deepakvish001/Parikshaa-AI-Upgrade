import sys


def main():
    t = sys.stdin.read().split()
    cards = [None, [t[0], t[1]], [t[2], t[3]], [t[4], t[5]]]
    out = []
    for i in range(int(t[6])):
        c, op, x = t[7 + 3 * i:10 + 3 * i]
        card = cards[int(c)]
        if op == "1":
            card[0] = x
            new = []
        elif op == "2":
            card[1] = x
            new = []
        elif op == "3":
            new = [card[1], x]
        else:
            new = [x, card[1]]
        out.append(" ".join(new + card))
    print("\n".join(out))


main()
