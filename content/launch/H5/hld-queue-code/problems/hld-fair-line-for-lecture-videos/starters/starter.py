from collections import deque


class FairLine:
    def __init__(self, cap):
        # TODO: what do you keep for each customer, and what for the circle?
        pass

    def add(self, customer, video):
        pass

    def take(self):
        return None

    def done(self, customer, video):
        pass

    def crash(self, customer, video):
        pass


# ---- The program around your class. ----
def main():
    q = int(input())
    line = FairLine(int(input()))
    given = {}
    for _ in range(q - 1):
        words = input().split()
        if words[0] == "add":
            line.add(words[1], words[2])
        elif words[0] == "take":
            got = line.take()
            if got is None:
                print(words[1], "nothing")
            else:
                given[words[1]] = got
                print(words[1], *got)
        elif words[1] in given:
            customer, video = given.pop(words[1])
            (line.done if words[0] == "done" else line.crash)(customer, video)


main()
