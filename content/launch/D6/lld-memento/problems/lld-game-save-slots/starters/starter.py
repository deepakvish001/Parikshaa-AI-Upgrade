class Memo:
    pass


class Game:
    def save(self):
        raise NotImplementedError

    def load(self, memo):
        raise NotImplementedError


class Hero(Game):
    def earn(self, amount):
        pass  # TODO

    def pick(self, item):
        pass

    def drop(self, item):
        return False

    def coins(self):
        return 0

    def bag(self):
        return []

    def save(self):
        return Memo()

    def load(self, memo):
        pass


class SaveShelf:
    def __init__(self, limit):
        pass

    def save(self, slot, game):
        return ""

    def load(self, slot, game):
        return False

    def lock(self, slot):
        return False

    def unlock(self, slot):
        return False

    def slots(self):
        return []


# ---- The program around your classes. ----
class Race(Game):
    class _Laps(Memo):
        def __init__(self, laps):
            self.laps = laps

    def __init__(self):
        self.laps = self.asked = 0

    def save(self):
        self.asked += 1
        return Race._Laps(self.laps)

    def load(self, memo):
        self.laps = memo.laps


def main():
    q, limit = map(int, input().split())
    games = {"hero": Hero(), "race": Race()}
    shelves = {"hero": SaveShelf(limit), "race": SaveShelf(limit)}
    use = "hero"
    for _ in range(q):
        name, *a = input().split()
        hero, race, shelf = games["hero"], games["race"], shelves[use]
        if name == "earn":
            hero.earn(int(a[0]))
        elif name == "pick":
            hero.pick(a[0])
        elif name == "drop":
            print("yes" if hero.drop(a[0]) else "no")
        elif name == "lap":
            race.laps += 1
        elif name == "fresh":
            games["hero"] = Hero()
        elif name == "hero":
            print(hero.coins(), " ".join(hero.bag()) or "-")
        elif name == "race":
            print(race.laps, race.asked)
        elif name == "use":
            use = a[0]
        elif name == "save":
            print(shelf.save(a[0], games[use]))
        elif name == "load":
            print("yes" if shelf.load(a[0], games[use]) else "no")
        elif name == "lock":
            print("yes" if shelf.lock(a[0]) else "no")
        elif name == "unlock":
            print("yes" if shelf.unlock(a[0]) else "no")
        else:
            print(" ".join(shelf.slots()) or "-")


main()
