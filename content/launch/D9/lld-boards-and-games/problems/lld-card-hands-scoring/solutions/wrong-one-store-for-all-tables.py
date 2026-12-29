from collections import deque


class Card:
    def __init__(self, rank, suit):
        self.rank, self.suit = rank, suit


class Scoring:
    def score(self, cards):
        raise NotImplementedError


class Deck:
    def __init__(self, cards):
        self._cards = deque(cards)

    def draw(self):
        return self._cards.popleft() if self._cards else None

    def put_under(self, card):
        self._cards.append(card)

    def left(self):
        return len(self._cards)


class Table:
    _all = {}

    def __init__(self, names, deck):
        self._hands = Table._all
        self._hands.update({name: [] for name in names})
        self._deck = deck

    def deal(self, count):
        if self._deck.left() < count * len(self._hands):
            return False
        for _ in range(count):
            for hand in self._hands.values():
                hand.append(self._deck.draw())
        return True

    def swap(self, name, place):
        hand = self._hands[name]
        if place > len(hand) or self._deck.left() == 0:
            return False
        old = hand.pop(place - 1)
        hand.append(self._deck.draw())
        self._deck.put_under(old)
        return True

    def hand(self, name):
        return list(self._hands[name])

    def score(self, name, scoring):
        return scoring.score(self.hand(name))

    def best(self, scoring):
        points = {name: self.score(name, scoring) for name in self._hands}
        most = max(points.values())
        return [name for name in points if points[name] == most]


class Pips(Scoring):
    def __init__(self, limit):
        self._limit = limit

    def score(self, cards):
        total = sum(min(card.rank, 10) for card in cards)
        return total if total <= self._limit else 0


class BestSuit(Scoring):
    def score(self, cards):
        return max(sum(card.rank for card in cards if card.suit == suit) for suit in "cdhs")


class WithPairs(Scoring):
    def __init__(self, inner, bonus):
        self._inner, self._bonus = inner, bonus

    def score(self, cards):
        ranks = [card.rank for card in cards]
        pairs = sum(ranks.count(rank) >= 2 for rank in set(ranks))
        return self._inner.score(list(cards)) + pairs * self._bonus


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
