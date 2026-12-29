from bisect import bisect_left, bisect_right, insort


class Board:
    def __init__(self, cuts, shards):
        self.cuts, self.shards = cuts, shards
        self.scores = {}

    def home(self, score):
        """The number of the shard for this score."""
        return bisect_right(self.cuts, score) - 1

    def before(self, home):
        """How many entries stand on the shards above this one."""
        return sum(shard.size() for shard in self.shards[home + 1:])

    def set_score(self, player, score):
        if player in self.scores:
            old = self.scores[player]
            self.shards[self.home(old)].drop(player, old)
        self.shards[self.home(score)].put(player, score)
        self.scores[player] = score

    def rank(self, player):
        if player not in self.scores:
            return None
        score = self.scores[player]
        home = self.home(score)
        return 1 + self.before(home) + self.shards[home].higher(score)

    def window(self, start, count):
        """Up to `count` entries of the whole board from position `start` on."""
        found = []
        for shard in reversed(self.shards):
            if len(found) == count:
                break
            if start >= shard.size():
                start -= shard.size()
                continue
            found += shard.read(start, count - len(found))
            start = 0
        return found

    def top(self, n):
        found = [entry for shard in self.shards for entry in shard.read(0, n)]
        return sorted(found, key=lambda entry: (-entry[1], entry[0]))[:n]

    def around(self, player, n):
        if player not in self.scores:
            return []
        score = self.scores[player]
        home = self.home(score)
        position = self.before(home) + self.shards[home].place(player, score)
        first = max(0, position - n)
        return self.window(first, position + n + 1 - first)


# ---- The program around your class. ----
class Shard:
    def __init__(self):
        self.rows = []  # (-score, player), in the order of the board
        self.returned = 0

    def put(self, player, score):
        insort(self.rows, (-score, player))

    def drop(self, player, score):
        self.rows.remove((-score, player))

    def size(self):
        return len(self.rows)

    def higher(self, score):
        return bisect_left(self.rows, (-score, ""))

    def place(self, player, score):
        return bisect_left(self.rows, (-score, player))

    def read(self, start, count):
        part = self.rows[max(0, start):max(0, start) + max(0, count)]
        self.returned += len(part)
        return [(player, -minus) for minus, player in part]


def main():
    q = int(input())
    cuts = [int(x) for x in input().split()]
    shards = [Shard() for _ in cuts]
    board = Board(list(cuts), list(shards))
    for _ in range(q - 1):
        kind, *rest = input().split()
        if kind == "set":
            board.set_score(rest[0], int(rest[1]))
            continue
        if kind == "sizes":
            print(*[shard.size() for shard in shards])
            continue
        for shard in shards:
            shard.returned = 0
        if kind == "rank":
            found, allowed = board.rank(rest[0]), 0
            text = "none" if found is None else str(found)
        else:
            if kind == "top":
                found, allowed = board.top(int(rest[0])), int(rest[0])
            else:
                found, allowed = board.around(rest[0], int(rest[1])), 2 * int(rest[1]) + 1
            text = " ".join(f"{player}:{score}" for player, score in found) or "none"
        print("read too much" if sum(shard.returned for shard in shards) > allowed else text)


main()
