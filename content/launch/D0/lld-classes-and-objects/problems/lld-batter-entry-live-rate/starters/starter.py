class BatterEntry:
    def __init__(self, name):
        pass  # TODO

    def name(self):
        return ""

    def add_ball(self, runs):
        pass

    def correct_ball(self, number, runs):
        return False

    def runs(self):
        return 0

    def balls(self):
        return 0

    def boundaries(self):
        return 0

    def strike_rate(self):
        return 0

    def is_faster_than(self, other):
        return False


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
