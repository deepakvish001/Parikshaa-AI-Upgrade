import sys


class Score:
    mark = ""

    def __init__(self, name, runs):
        self.name = name
        self.runs = runs

    def line(self):
        return f"{self.name} {self.runs}{self.mark}"

    @staticmethod
    def valid(card):
        parts = card.split(":")
        if len(parts) != 2:
            return False
        name, runs = parts
        return name.isalpha() and runs.isdigit() and int(runs) <= 999

    @classmethod
    def from_card(cls, card):
        if not Score.valid(card):
            return None
        name, runs = card.split(":")
        return cls(name, int(runs))

    @classmethod
    def from_balls(cls, name, balls):
        total = sum(int(ball) for ball in balls)
        return cls.from_card(f"{name}:{total}")


class NotOut(Score):
    mark = "*"


class Junior(Score):
    mark = "(j)"

    @staticmethod
    def valid(card):
        return Score.valid(card) and int(card.split(":")[1]) <= 50


def main():
    data = sys.stdin.read().split("\n")
    kinds = {"score": Score, "notout": NotOut, "junior": Junior}
    for k in range(1, int(data[0]) + 1):
        w = data[k].split()
        cls = kinds[w[1]]
        if w[0] == "check":
            print("yes" if cls.valid(w[2]) else "no")
            continue
        made = cls.from_card(w[2]) if w[0] == "card" else cls.from_balls(w[2], w[3])
        print("no" if made is None else made.line())


main()
