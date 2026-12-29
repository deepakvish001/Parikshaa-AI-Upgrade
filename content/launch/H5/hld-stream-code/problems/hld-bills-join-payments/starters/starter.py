class Matcher:
    def __init__(self, before, after, late):
        # TODO: the settings, the mark, and the events you still need
        pass

    def add(self, kind, time, phone, name):
        return []

    def held(self):
        return 0


# ---- The program around your class. ----
def main():
    q = int(input())
    matcher = Matcher(*[int(x) for x in input().split()])
    for _ in range(q - 1):
        kind, time, phone, name = input().split()
        partners = matcher.add(kind, int(time), phone, name)
        if partners is None:
            print(name, "late")
        else:
            print(name, "pairs", " ".join(partners) or "-", "held", matcher.held())


main()
