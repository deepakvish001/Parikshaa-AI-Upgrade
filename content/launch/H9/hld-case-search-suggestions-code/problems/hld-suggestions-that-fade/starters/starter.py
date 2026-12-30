class Suggestions:
    def __init__(self, k, keep, period, spellings):
        # TODO: the settings, the counts, the lists
        pass

    def searched(self, now, spelling):
        pass

    def block(self, phrase):
        pass

    def unblock(self, phrase):
        pass

    def build(self, now):
        pass

    def suggest(self, prefix):
        return []


# ---- The program around your class. ----
def main():
    q = int(input())
    k, keep, period, m = [int(x) for x in input().split()]
    spellings = {}
    for _ in range(m):
        words = input().split()
        spellings[words[0]] = words
    app = Suggestions(k, keep, period, spellings)
    for _ in range(q - 1 - m):
        kind, *rest = input().split()
        if kind == "search":
            app.searched(int(rest[0]), rest[1])
        elif kind == "block":
            app.block(rest[0])
        elif kind == "unblock":
            app.unblock(rest[0])
        elif kind == "build":
            app.build(int(rest[0]))
        else:
            print(" ".join(app.suggest(rest[0])) or "none")


main()
