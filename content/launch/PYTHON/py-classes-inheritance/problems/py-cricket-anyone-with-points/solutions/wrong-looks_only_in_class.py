import sys


class Batter:
    def __init__(self, name, runs):
        self.name = name
        self.runs = runs

    def points(self):
        return self.runs


class Bowler:
    def __init__(self, name, wickets):
        self.name = name
        self.wickets = wickets

    def points(self):
        return 25 * self.wickets


class Fan:
    def __init__(self, name):
        self.name = name


class Coach:
    def __init__(self, name, x):
        self.name = name
        self.points = x


class Guest:
    def __init__(self, name, x):
        self.name = name
        self.points = lambda: x


def tally(people):
    count = 0
    total = 0
    best_name = "-"
    best = None
    for person in people:
        give = getattr(person, "points", None) if "points" in vars(type(person)) else None
        if not callable(give):
            continue
        value = give()
        count += 1
        total += value
        if best is None or value > best:
            best = value
            best_name = person.name
    return (count, total, best_name)


def newcomer(name, x):
    kind = type("Kind" + name, (), {"points": lambda self: x})
    person = kind()
    person.name = name
    return person


def main():
    data = sys.stdin.read().split("\n")
    q = int(data[0])
    people = []
    for k in range(1, q + 1):
        w = data[k].split()
        if w[0] == "bat":
            people.append(Batter(w[1], int(w[2])))
        elif w[0] == "bowl":
            people.append(Bowler(w[1], int(w[2])))
        elif w[0] == "fan":
            people.append(Fan(w[1]))
        elif w[0] == "coach":
            people.append(Coach(w[1], int(w[2])))
        elif w[0] == "guest":
            people.append(Guest(w[1], int(w[2])))
        elif w[0] == "new":
            people.append(newcomer(w[1], int(w[2])))
        else:
            print(*tally(people))


main()
