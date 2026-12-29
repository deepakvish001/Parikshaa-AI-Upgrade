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
        self._runs = runs

    def team_runs(self):
        return self._runs

    def batter_runs(self):
        return self._runs

    def ran(self):
        return 0 if self._runs in (4, 6) else self._runs


class Wide(Ball):
    def __init__(self, ran):
        self._ran = ran

    def team_runs(self):
        return 1 + self._ran

    def ran(self):
        return self._ran

    def counts(self):
        return False


class NoBall(Hit):
    def team_runs(self):
        return 1 + super().team_runs()

    def counts(self):
        return False


class Byes(Ball):
    def __init__(self, ran):
        self._ran = ran

    def team_runs(self):
        return self._ran

    def ran(self):
        return self._ran


class Out(Ball):
    def team_runs(self):
        return 0

    def is_out(self):
        return True


class Innings:
    BALLS_IN_OVER = 6

    def __init__(self, players, overs, target):
        self._players = list(players)
        self._overs = overs
        self._target = target
        self._balls = []
        self._start()

    def bowl(self, ball):
        if self.result() != "playing":
            return False
        self._balls.append(ball)
        self._apply(ball)
        return True

    def undo(self):
        if not self._balls:
            return False
        ball = self._balls.pop()
        self._runs -= ball.team_runs()
        self._made[self._facing if ball.ran() % 2 == 0 else self._other] -= ball.batter_runs()
        self._counted -= ball.counts()
        return True

    def result(self):
        if self._target and self._runs >= self._target:
            return "target"
        if self._wickets == len(self._players) - 1:
            return "all-out"
        if self._counted == self._overs * self.BALLS_IN_OVER:
            return "overs-done"
        return "playing"

    def score(self):
        overs, balls = divmod(self._counted, self.BALLS_IN_OVER)
        return f"{self._runs}/{self._wickets} {overs}.{balls}"

    def batting(self):
        return [self._players[i] for i in (self._facing, self._other) if i < len(self._players)]

    def runs_of(self, player):
        return self._made[self._players.index(player)] if player in self._players else -1

    def extras(self):
        return self._runs - sum(self._made)

    def _start(self):
        self._runs = self._wickets = self._counted = 0
        self._made = [0] * len(self._players)
        self._facing, self._other, self._next = 0, 1, 2

    def _change_ends(self):
        self._facing, self._other = self._other, self._facing

    def _apply(self, ball):
        faced = self._facing
        self._runs += ball.team_runs()
        self._made[faced] += ball.batter_runs()
        if ball.ran() % 2 == 1:
            self._change_ends()
        if ball.is_out():
            self._wickets += 1
            if self._facing == faced:
                self._facing = self._next
            else:
                self._other = self._next
            self._next += 1
        if ball.counts():
            self._counted += 1
            if self._counted % self.BALLS_IN_OVER == 0:
                self._change_ends()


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
