from collections import deque


class Desk:
    def __init__(self, size, patience):
        # TODO: the settings, and the queue
        pass

    def add(self, now, name, level):
        return None

    def take(self, now):
        return None


# ---- The program around your class. ----
def main():
    q = int(input())
    desk = Desk(*[int(x) for x in input().split()])
    for _ in range(q - 1):
        words = input().split()
        now = int(words[1])
        if words[0] == "add":
            name = desk.add(now, words[2], int(words[3]))
            print("kept all" if name is None else f"dropped {name}")
        else:
            name = desk.take(now)
            print("idle" if name is None else f"doing {name}")


main()
