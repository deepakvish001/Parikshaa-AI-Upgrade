import heapq


def jitter(card, spread):
    """Given: the card's own delay, from 0 to spread, always the same."""
    return sum(place * ord(letter) for place, letter in enumerate(card, 1)) % (spread + 1)


class BalanceCache:
    def __init__(self, life, spread):
        self.life, self.spread = life, spread
        self.kept = {}
        self.ends = []

    def put(self, now, card, balance):
        end = now + self.life + jitter(card, self.spread)
        self.kept[card] = (balance, end)
        heapq.heappush(self.ends, (end, card))

    def get(self, now, card):
        balance, end = self.kept.get(card, (None, 0))
        if now >= end:
            return None
        self.put(now, card, balance)
        return balance

    def sweep(self, now):
        dead = []
        while self.ends and self.ends[0][0] <= now:
            end, card = heapq.heappop(self.ends)
            if card in self.kept and self.kept[card][1] == end:
                del self.kept[card]
                dead.append(card)
        return dead


# ---- The program around your class. ----
def main():
    q = int(input())
    cache = BalanceCache(*[int(x) for x in input().split()])
    for _ in range(q - 1):
        kind, now, *rest = input().split()
        if kind == "put":
            cache.put(int(now), rest[0], int(rest[1]))
        elif kind == "get":
            balance = cache.get(int(now), rest[0])
            print(rest[0], "miss" if balance is None else balance)
        else:
            print("swept", *(cache.sweep(int(now)) or ["nothing"]))


main()
