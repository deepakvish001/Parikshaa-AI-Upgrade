import heapq


def jitter(card, spread):
    """Given: the card's own delay, from 0 to spread, always the same."""
    return sum(place * ord(letter) for place, letter in enumerate(card, 1)) % (spread + 1)


class BalanceCache:
    def __init__(self, life, spread):
        # TODO: the settings, and what you keep for each card
        pass

    def put(self, now, card, balance):
        pass

    def get(self, now, card):
        return None

    def sweep(self, now):
        return []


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
