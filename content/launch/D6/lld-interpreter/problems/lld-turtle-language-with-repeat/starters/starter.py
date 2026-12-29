class Turtle:
    def forward(self, n):
        raise NotImplementedError

    def left(self):
        raise NotImplementedError

    def right(self):
        raise NotImplementedError


class Step:
    def run(self, turtle):
        raise NotImplementedError


class Repeat(Step):
    def __init__(self, times, body):
        pass  # TODO

    def run(self, turtle):
        pass


class TurtleReader:
    def read(self, text):
        return Repeat(0, None)


# ---- The program around your classes. ----
class Walker(Turtle):
    def __init__(self):
        self.x = self.y = self.way = 0

    def forward(self, n):
        self.x += [0, 1, 0, -1][self.way] * n
        self.y += [1, 0, -1, 0][self.way] * n

    def left(self):
        self.way = (self.way + 3) % 4

    def right(self):
        self.way = (self.way + 1) % 4


class Scribe(Turtle):
    def __init__(self):
        self.calls = []

    def forward(self, n):
        self.calls.append(f"f{n}")

    def left(self):
        self.calls.append("l")

    def right(self):
        self.calls.append("r")


class Hop(Step):
    def __init__(self, n):
        self.n = n

    def run(self, turtle):
        turtle.forward(self.n)
        turtle.right()
        turtle.forward(self.n)
        turtle.left()


def main():
    reader, steps, walker = TurtleReader(), {}, Walker()
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "read":
            steps[a[0]] = reader.read(" ".join(a[1:]))
        elif name == "hop":
            steps[a[0]] = Hop(int(a[1]))
        elif name == "wrap":
            steps[a[0]] = Repeat(int(a[1]), steps[a[2]])
        elif name == "go":
            steps[a[0]].run(walker)
            print(walker.x, walker.y, "NESW"[walker.way])
        elif name == "home":
            walker = Walker()
        else:
            scribe = Scribe()
            steps[a[0]].run(scribe)
            print(" ".join(scribe.calls) or "-")


main()
