import sys


class FanRaffle:
    def __init__(self):
        self.row = []  # (owner, depth in the owner's list of places)
        self.places = {}

    def buy(self, fan):
        row = self.row
        mine = self.places.setdefault(fan, [])
        row.append((fan, len(mine)))
        mine.append(len(row) - 1)
        held = len(mine)
        return held  # viz: buy

    def refund(self, fan):
        row = self.row
        mine = self.places.get(fan)
        done = 0
        if mine:
            p = mine.pop()
            end = row.pop()
            if p < len(row):
                row[p] = end
                owner, depth = end
                theirs = self.places[owner]
                theirs[theirs.index(len(row))] = p
            done = 1
        return done  # viz: refund

    def draw(self, r):
        row = self.row
        winner = row[r % len(row)][0] if row else -1
        return winner  # viz: draw


def main():
    data = iter(sys.stdin.read().split())
    raffle = FanRaffle()
    out = []
    for _ in range(int(next(data))):
        kind = next(data)
        x = int(next(data))
        if kind == "B":
            out.append(raffle.buy(x))
        elif kind == "F":
            out.append(raffle.refund(x))
        else:
            out.append(raffle.draw(x))
    print("\n".join(map(str, out)))


main()
