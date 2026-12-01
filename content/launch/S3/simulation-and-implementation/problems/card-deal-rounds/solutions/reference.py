import sys

JOKER = 0


def main():
    data = sys.stdin.buffer.read().split()
    n, p = int(data[0]), int(data[1])
    cards = [int(x) for x in data[2:2 + n]]
    hands = [[] for _ in range(p)]      # hands[k] = cards of player k + 1, in order
    turn = 0                            # index of the player who gets the next card
    for i in range(n):
        c = cards[i]
        hands[turn].append(c)                                                  # viz: give
        if c == JOKER:
            turn = (turn + 2) % p                                              # viz: skip
        else:
            turn = (turn + 1) % p
    out = []
    for hand in hands:
        out.append(" ".join(map(str, [len(hand)] + hand)))
    sys.stdout.write("\n".join(out) + "\n")


main()
