import sys


# TODO: write the class Score: mark, __init__, line, valid, from_card, from_balls
class Score:
    mark = ""
~     def __init__(self, name, runs):
        pass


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
