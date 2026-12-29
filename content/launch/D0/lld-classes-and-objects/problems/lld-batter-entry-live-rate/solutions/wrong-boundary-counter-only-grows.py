class BatterEntry:
    def __init__(self, name):
        self._name = name
        self._balls = []
        self._fours_and_sixes = 0

    def name(self):
        return self._name

    def add_ball(self, runs):
        self._balls.append(runs)
        self._fours_and_sixes += runs in (4, 6)

    def correct_ball(self, number, runs):
        if not 1 <= number <= len(self._balls):
            return False
        self._balls[number - 1] = runs
        return True

    def runs(self):
        return sum(self._balls)

    def balls(self):
        return len(self._balls)

    def boundaries(self):
        return self._fours_and_sixes

    def strike_rate(self):
        return self.runs() * 100 // self.balls() if self._balls else 0

    def is_faster_than(self, other):
        return self.strike_rate() > other.strike_rate()


# ---- The program around your classes. ----
def main():
    board = {}
    for _ in range(int(input())):
        name, who, *a = input().split()
        if name == "batter":
            board[who] = BatterEntry(who)
            continue
        entry = board[who]
        if name == "ball":
            entry.add_ball(int(a[0]))
        elif name == "fix":
            print("fixed" if entry.correct_ball(int(a[0]), int(a[1])) else "refused")
        elif name == "card":
            print(entry.name(), entry.runs(), entry.balls(), entry.boundaries(), entry.strike_rate())
        else:
            print("yes" if entry.is_faster_than(board[a[0]]) else "no")


main()
