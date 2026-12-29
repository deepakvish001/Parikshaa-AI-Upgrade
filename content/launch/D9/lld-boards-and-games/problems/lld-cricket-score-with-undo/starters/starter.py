class Ball:
    def team_runs(self):
        raise NotImplementedError

    def batter_runs(self):
        return 0

    def ran(self):
        return 0

    def counts(self):
        return True

    def is_out(self):
        return False


class Hit(Ball):
    def __init__(self, runs):
        pass  # TODO

    def team_runs(self):
        return 0


class Wide(Ball):
    def __init__(self, ran):
        pass

    def team_runs(self):
        return 0


class NoBall(Ball):
    def __init__(self, runs):
        pass

    def team_runs(self):
        return 0


class Byes(Ball):
    def __init__(self, ran):
        pass

    def team_runs(self):
        return 0


class Out(Ball):
    def team_runs(self):
        return 0


class Innings:
    def __init__(self, players, overs, target):
        pass

    def bowl(self, ball):
        return False

    def undo(self):
        return False

    def result(self):
        return ""

    def score(self):
        return ""

    def batting(self):
        return []

    def runs_of(self, player):
        return 0

    def extras(self):
        return 0


# ---- The program around your classes. ----
class RunOut(Ball):
    def __init__(self, ran):
        self.times = ran

    def team_runs(self):
        return self.times

    def batter_runs(self):
        return self.times

    def ran(self):
        return self.times

    def is_out(self):
        return True


class Penalty(Ball):
    def team_runs(self):
        return 5

    def counts(self):
        return False


KINDS = {"hit": Hit, "wide": Wide, "noball": NoBall, "byes": Byes, "out": Out, "runout": RunOut, "penalty": Penalty}


def main():
    lists = [["asha", "ravi"], ["asha", "ravi"]]
    games = [Innings(names, 1, 0) for names in lists]
    now = 0
    for _ in range(int(input())):
        name, *a = input().split()
        game = games[now]
        if name == "new":
            lists[now] = a[3:]
            games[now] = Innings(lists[now], int(a[0]), int(a[1]))
        elif name == "other":
            now = 1 - now
        elif name == "late":
            lists[now].append(a[0])
        elif name in KINDS:
            if not game.bowl(KINDS[name](*map(int, a))):
                print("refused")
        elif name == "undo":
            print("undone" if game.undo() else "nothing")
        elif name == "batting":
            print(" ".join(game.batting()))
        elif name == "runs":
            print(game.runs_of(a[0]))
        else:
            print({"result": game.result, "score": game.score, "extras": game.extras}[name]())


main()
