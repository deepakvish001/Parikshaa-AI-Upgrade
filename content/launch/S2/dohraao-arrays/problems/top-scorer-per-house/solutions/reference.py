import sys


class Student:
    def __init__(self, name, house, points):
        self.name = name
        self.house = house
        self.points = points


def top_per_house(cls, h):
    # best[k] = index of the top student of house k so far, or -1 while house k has nobody.
    # Strict > keeps the first student on a tie.
    best = [-1] * (h + 1)
    for i in range(len(cls)):
        name = cls[i].name
        house = cls[i].house
        pts = cls[i].points
        if best[house] == -1 or pts > cls[best[house]].points:  # viz: check
            best[house] = i
    return best


def main():
    data = sys.stdin.buffer.read().split()
    n, h = int(data[0]), int(data[1])
    cls = []
    pos = 2
    for _ in range(n):
        cls.append(Student(data[pos].decode(), int(data[pos + 1]), int(data[pos + 2])))
        pos += 3
    best = top_per_house(cls, h)
    out = []
    for k in range(1, h + 1):
        b = best[k]
        if b == -1:
            line = "NONE"
        else:
            line = cls[b].name + " " + str(cls[b].points)
        out.append(line)  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
