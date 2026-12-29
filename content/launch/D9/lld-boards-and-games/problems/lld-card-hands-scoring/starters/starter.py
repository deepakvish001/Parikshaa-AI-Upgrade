from collections import deque


class Card:
    def __init__(self, rank, suit):
        self.rank, self.suit = rank, suit


class Scoring:
    def score(self, cards):
        raise NotImplementedError


class Deck:
    def __init__(self, cards):
        pass  # TODO

    def draw(self):
        return None

    def put_under(self, card):
        pass

    def left(self):
        return 0


class Table:
    def __init__(self, names, deck):
        pass

    def deal(self, count):
        return False

    def swap(self, name, place):
        return False

    def hand(self, name):
        return []

    def score(self, name, scoring):
        return 0

    def best(self, scoring):
        return []


class Pips(Scoring):
    def __init__(self, limit):
        pass

    def score(self, cards):
        return 0


class BestSuit(Scoring):
    def score(self, cards):
        return 0


class WithPairs(Scoring):
    def __init__(self, inner, bonus):
        pass

    def score(self, cards):
        return 0


# ---- The program around your classes. ----
class Ends(Scoring):
    def score(self, cards):
        cards.sort(key=lambda card: card.rank)
        points = cards[-1].rank - cards[0].rank if cards else 0
        cards.clear()
        return points


def rule(words):
    kind = words.pop(0)
    if kind == "pips":
        return Pips(int(words[0]))
    if kind == "suit":
        return BestSuit()
    if kind == "ends":
        return Ends()
    bonus = int(words.pop(0))
    return WithPairs(rule(words), bonus)


def main():
    tables, decks = {}, {}
    for _ in range(int(input())):
        name, t, *a = input().split()
        if name == "table":
            p = int(a[0])
            cards = [Card(int(x[:-1]), x[-1]) for x in a[p + 2:]]
            decks[t] = Deck(cards)
            tables[t] = Table(a[1:p + 1], decks[t])
            cards.clear()
        elif name == "deal":
            print("yes" if tables[t].deal(int(a[0])) else "no")
        elif name == "swap":
            print("yes" if tables[t].swap(a[0], int(a[1])) else "no")
        elif name == "hand":
            cards = tables[t].hand(a[0])
            print(" ".join(f"{c.rank}{c.suit}" for c in cards) or "-")
            cards.clear()
        elif name == "left":
            print(decks[t].left())
        elif name == "score":
            print(tables[t].score(a[0], rule(a[1:])))
        else:
            print(*tables[t].best(rule(a)))


main()
