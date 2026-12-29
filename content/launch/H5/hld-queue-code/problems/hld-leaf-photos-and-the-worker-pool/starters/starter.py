class LeafDesk:
    def __init__(self, step, per, low, high, rest):
        # TODO: the settings, the pool and the photos
        pass

    def add(self, now, name, urgency):
        pass

    def done(self, now, name):
        pass

    def crash(self, now, name):
        pass

    def tick(self, now):
        return 0, []


# ---- The program around your class. ----
def main():
    q = int(input())
    desk = LeafDesk(*[int(x) for x in input().split()])
    held = []
    for _ in range(q - 1):
        words = input().split()
        kind, now = words[0], int(words[1])
        if kind == "add":
            desk.add(now, words[2], int(words[3]))
        elif kind == "tick":
            size, names = desk.tick(now)
            held.extend(names)
            print(size, " ".join(names) or "-")
        elif int(words[2]) <= len(held):
            name = held.pop(int(words[2]) - 1)
            (desk.done if kind == "done" else desk.crash)(now, name)


main()
