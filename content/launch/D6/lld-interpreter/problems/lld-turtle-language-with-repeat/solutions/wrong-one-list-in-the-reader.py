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


class Forward(Step):
    def __init__(self, n):
        self.n = n

    def run(self, turtle):
        turtle.forward(self.n)


class Left(Step):
    def run(self, turtle):
        turtle.left()


class Right(Step):
    def run(self, turtle):
        turtle.right()


class Sequence(Step):
    def __init__(self, steps):
        self.steps = steps

    def run(self, turtle):
        for step in self.steps:
            step.run(turtle)


class Repeat(Step):
    def __init__(self, times, body):
        self.times, self.body = times, body

    def run(self, turtle):
        for _ in range(self.times):
            self.body.run(turtle)


class TurtleReader:
    def __init__(self):
        self.whole = []

    def read(self, text):
        self.whole.clear()
        self.whole.extend(self._steps(iter(text.split())).steps)
        return Sequence(self.whole)

    def _steps(self, words):
        """Reads up to the closing bracket, or to the end."""
        steps = []
        for word in words:
            if word == "}":
                break
            if word == "forward":
                steps.append(Forward(int(next(words))))
            elif word == "repeat":
                times = int(next(words))
                next(words)  # the opening bracket
                steps.append(Repeat(times, self._steps(words)))
            else:
                steps.append(Left() if word == "left" else Right())
        return Sequence(steps)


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
