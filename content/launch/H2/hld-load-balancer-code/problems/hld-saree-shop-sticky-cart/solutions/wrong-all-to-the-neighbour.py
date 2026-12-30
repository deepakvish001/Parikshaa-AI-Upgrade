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
        self.servers = []
        self.home = {}

    def rank(self, user, server):
        """The smallest rank wins: high score first, then the smaller name."""
        return (-score(user, server), server)

    def best(self, user):
        return min(self.servers, key=lambda server: self.rank(user, server), default=None)

    def visit(self, user):
        if user not in self.home:
            self.home[user] = self.best(user)
        return self.home[user]

    def up(self, server):
        if server in self.servers:
            return []
        self.servers.append(server)
        moved = []
        for user, old in self.home.items():
            if old is None or self.rank(user, server) < self.rank(user, old):
                moved.append(user)
        for user in moved:
            self.home[user] = server
        return moved

    def down(self, server):
        if server not in self.servers:
            return []
        self.servers.remove(server)
        moved = [user for user, old in self.home.items() if old == server]
        later = sorted(s for s in self.servers if s > server) or sorted(self.servers) or [None]
        for user in moved:
            self.home[user] = later[0]
        return moved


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
