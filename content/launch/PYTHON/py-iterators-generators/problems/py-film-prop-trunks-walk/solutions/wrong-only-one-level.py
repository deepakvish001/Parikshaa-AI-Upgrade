import sys
from itertools import islice


class Trunk:
    opened = 0

    def __init__(self):
        self._things = []

    @property
    def contents(self):
        Trunk.opened += 1
        return self._things


def props(trunk):
    for thing in trunk.contents:
        if isinstance(thing, Trunk):
            for inner in thing.contents:
                if not isinstance(inner, Trunk):
                    yield inner
        else:
            yield thing


def main():
    lines = sys.stdin.read().split("\n")
    stack = [Trunk()]
    for word in lines[0].split():
        if word == "(":
            child = Trunk()
            stack[-1]._things.append(child)
            stack.append(child)
        elif word == ")":
            stack.pop()
        else:
            stack[-1]._things.append(int(word))
    walk = props(stack[0]._things[0])
    for k in map(int, lines[2].split()):
        got = list(islice(walk, k))
        print(len(got), sum(got), Trunk.opened)


main()
