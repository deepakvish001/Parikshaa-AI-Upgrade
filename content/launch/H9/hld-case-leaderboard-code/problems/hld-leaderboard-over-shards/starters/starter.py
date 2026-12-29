from bisect import bisect_left, bisect_right, insort


class Board:
    def __init__(self, cuts, shards):
        # TODO: keep what you need
        pass

    def set_score(self, player, score):
        pass

    def rank(self, player):
        return None

    def top(self, n):
        return []

    def around(self, player, n):
        return []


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
