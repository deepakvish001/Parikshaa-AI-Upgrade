from enum import Enum


class Status(Enum):
    SCHEDULED = 0
    PLAYING = 1
    EXTRA_TIME = 2
    SHOOTOUT = 3
    FINISHED = 4
    ABANDONED = 5


class Match:
    def __init__(self, home, away, knockout):
        self._teams = [home, away]
        self._knockout = knockout
        self._status = Status.SCHEDULED
        self._level = True
        self._goals = {home: 0, away: 0}
        self._shootout = {home: 0, away: 0}

    def status(self):
        return self._status

    def allowed(self):
        level = self._level
        found = []
        if self._status is Status.SCHEDULED:
            found = [Status.PLAYING]
        elif self._status is Status.PLAYING:
            found = [Status.EXTRA_TIME if self._knockout and level else Status.FINISHED]
        elif self._status is Status.EXTRA_TIME:
            found = [Status.SHOOTOUT if level else Status.FINISHED]
        elif self._status is Status.SHOOTOUT and self._lead(self._shootout) != 0:
            found = [Status.FINISHED]
        if self._status not in (Status.FINISHED, Status.ABANDONED):
            found.append(Status.ABANDONED)
        return found

    def move_to(self, status):
        if status not in self.allowed():
            return False
        self._status = status
        return True

    def goal(self, team):
        count = self._running_count()
        if team not in count:
            return False
        count[team] += 1
        self._level = self._lead(self._goals) == 0
        return True

    def cancel_goal(self, team):
        count = self._running_count()
        if count.get(team, 0) == 0:
            return False
        count[team] -= 1
        return True

    def score(self):
        return "-".join(str(self._goals[t]) for t in self._teams)

    def shootout(self):
        return "-".join(str(self._shootout[t]) for t in self._teams)

    def winner(self):
        lead = self._lead(self._goals) or self._lead(self._shootout)
        if self._status is not Status.FINISHED or lead == 0:
            return "-"
        return self._teams[0] if lead > 0 else self._teams[1]

    def _lead(self, count):
        return count[self._teams[0]] - count[self._teams[1]]

    def _running_count(self):
        if self._status is Status.SHOOTOUT:
            return self._shootout
        if self._status in (Status.PLAYING, Status.EXTRA_TIME):
            return self._goals
        return {}


# ---- The program around your class. ----
def main():
    matches = {}
    for _ in range(int(input())):
        command, name, *a = input().split()
        if command in ("league", "knockout"):
            matches[name] = Match(a[0], a[1], command == "knockout")
            continue
        match = matches[name]
        if command == "show":
            print(match.status().name, match.score(), match.shootout(), match.winner())
        elif command == "allowed":
            got = match.allowed()
            print(" ".join(s.name for s in got) or "-")
            got.clear()
        elif command == "move":
            print("yes" if match.move_to(Status[a[0]]) else "no")
        else:
            print("yes" if (match.goal if command == "goal" else match.cancel_goal)(a[0]) else "no")


main()
