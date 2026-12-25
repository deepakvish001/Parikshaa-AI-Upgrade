import sys


class WorkoutCards:
    def __init__(self, n, seed):
        self.n = n
        self.state = seed
        self.left = n
        self.moved = {}

    def draw(self):
        self.state = self.state * 48271 % 2147483647
        moved = self.moved
        left = self.left
        p = self.state % left
        card = moved.get(p, p + 1)
        moved[p] = moved.get(left - 1, left)
        left -= 1
        self.left = left
        if left == 0:
            self.restart()
        return card  # viz: draw

    def restart(self):
        self.left = self.n
        self.moved.clear()
        moved = self.moved  # viz: restart


def main():
    data = sys.stdin.read().split()
    cards = WorkoutCards(int(data[0]), int(data[1]))
    out = []
    for op in data[3:]:
        if op == "D":
            out.append(cards.draw())
        else:
            cards.restart()
    print("\n".join(map(str, out)))


main()
