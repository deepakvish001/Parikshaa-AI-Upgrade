import sys


class DishBoard:
    def __init__(self):
        dishes, counts = 100001, 60002
        self.have = [0] * dishes
        self.older = [0] * dishes
        self.newer = [0] * dishes
        self.tail = [0] * counts
        self.head = [0] * counts
        self.up = [0] * counts
        self.down = [0] * counts

    def join(self, dish, c, after):
        if not self.tail[c]:
            higher = self.up[after]
            self.up[after], self.down[c] = c, after
            self.up[c], self.down[higher] = higher, c
        last = self.tail[c]
        if not last:
            self.head[c] = dish
        self.older[dish], self.newer[dish] = last, 0
        if last:
            self.newer[last] = dish
        self.tail[c] = dish
        self.have[dish] = c

    def leave(self, dish):
        c, old, new = self.have[dish], self.older[dish], self.newer[dish]
        if old:
            self.newer[old] = new
        else:
            self.head[c] = new
        if new:
            self.older[new] = old
        else:
            self.tail[c] = old
        if not self.tail[c]:
            low, high = self.down[c], self.up[c]
            self.up[low], self.down[high] = high, low
        self.have[dish] = 0

    def order(self, dish):
        c = self.have[dish]
        if c:
            self.leave(dish)
        self.join(dish, c + 1, c if not c or self.tail[c] else self.down[c])
        return c + 1

    def cancel(self, dish):
        c = self.have[dish]
        if not c:
            return 0
        self.leave(dish)
        if c > 1:
            self.join(dish, c - 1, self.down[c])
        return c - 1

    def drop(self, dish):
        c = self.have[dish]
        if c:
            self.leave(dish)
        return c

    def hottest(self):
        found = self.head[self.down[0]]
        return found

    def coldest(self):
        found = self.head[self.up[0]]
        return found


def main():
    data = iter(sys.stdin.read().split())
    board = DishBoard()
    out = []
    for _ in range(int(next(data))):
        op = next(data)
        if op == "H":
            out.append(board.hottest())
        elif op == "L":
            out.append(board.coldest())
        else:
            act = board.order if op == "O" else board.cancel if op == "C" else board.drop
            out.append(act(int(next(data))))
    print("\n".join(map(str, out)))


main()
