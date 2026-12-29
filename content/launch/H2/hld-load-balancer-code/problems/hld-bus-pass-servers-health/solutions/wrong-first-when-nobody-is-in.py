class Healthy:
    def __init__(self, names, n, m):
        self.names, self.n, self.m = names, n, m
        self.inside = {name: True for name in names}
        self.against = {name: 0 for name in names}
        self.turn = 0

    def check(self, name, ok):
        inside = self.inside[name]
        if ok == inside:
            self.against[name] = 0
            return
        self.against[name] += 1
        if self.against[name] == (self.n if inside else self.m):
            self.inside[name] = not inside
            self.against[name] = 0

    def pick(self):
        size = len(self.names)
        if not any(self.inside.values()):
            return self.names[0]
        nobody = False
        for step in range(size):
            place = (self.turn + step) % size
            name = self.names[place]
            if nobody or self.inside[name]:
                self.turn = (place + 1) % size
                return name


# ---- The program around your class. ----
def main():
    q = int(input())
    n, m, *names = input().split()
    servers = Healthy(names, int(n), int(m))
    for _ in range(q - 1):
        word = input().split()
        if word[0] == "pass":
            print(servers.pick())
        else:
            servers.check(word[1], word[0] == "good")


main()
