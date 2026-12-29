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
        pass  # TODO

    def status(self):
        return Status.SCHEDULED

    def allowed(self):
        return []

    def move_to(self, status):
        return False

    def goal(self, team):
        return False

    def cancel_goal(self, team):
        return False

    def score(self):
        return "0-0"

    def shootout(self):
        return "0-0"

    def winner(self):
        return "-"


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
