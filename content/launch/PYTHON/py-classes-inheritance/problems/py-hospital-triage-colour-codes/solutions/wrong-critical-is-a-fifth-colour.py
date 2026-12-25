import sys
from enum import Enum, auto


class Triage(Enum):
    RED = auto()
    YELLOW = auto()
    GREEN = auto()
    BLUE = auto()
    CRITICAL = auto()

    def step_up(self):
        return Triage(max(1, self.value - 1))


def show(member):
    print(member.name, member.value)


def main():
    rows = sys.stdin.read().split("\n")
    board = {member: 0 for member in Triage}
    for row in rows[1:int(rows[0]) + 1]:
        p = row.split()
        if p[0] == "BOARD":
            print(" ".join(f"{m.name}={board[m]}" for m in Triage))
            continue
        try:
            member = Triage(int(p[1])) if p[0] == "CODE" else Triage[p[1]]
        except (KeyError, ValueError):
            print("unknown")
            continue
        if p[0] == "UP":
            member = member.step_up()
        elif p[0] == "ADMIT":
            board[member] += 1
        show(member)


main()
