from functools import lru_cache


# ---- Given to you: call score(user, server). ----
@lru_cache(maxsize=None)
def score(user, server):
    h = 0
    for character in user + "/" + server:
        h = (h + ord(character)) ** 2 % 1000003
    return h


class Sticky:
    def __init__(self):
        # TODO: the servers that are up, and the known users
        pass

    def visit(self, user):
        return None

    def up(self, server):
        return []

    def down(self, server):
        return []


# ---- The program around your class. ----
def main():
    sticky = Sticky()
    for _ in range(int(input())):
        word, name = input().split()
        if word == "visit":
            server = sticky.visit(name)
            print("none" if server is None else server)
        else:
            moved = sticky.up(name) if word == "up" else sticky.down(name)
            print("moved", *(moved or ["nobody"]))


main()
