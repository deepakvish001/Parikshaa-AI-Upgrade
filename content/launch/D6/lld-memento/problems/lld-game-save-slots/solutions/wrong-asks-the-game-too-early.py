class Memo:
    pass


class Game:
    def save(self):
        raise NotImplementedError

    def load(self, memo):
        raise NotImplementedError


class _HeroMemo(Memo):
    def __init__(self, coins, bag):
        self.coins, self.bag = coins, bag


class Hero(Game):
    def __init__(self):
        self._coins = 0
        self._bag = []

    def earn(self, amount):
        self._coins += amount

    def pick(self, item):
        self._bag.append(item)

    def drop(self, item):
        if item not in self._bag:
            return False
        self._bag.remove(item)
        return True

    def coins(self):
        return self._coins

    def bag(self):
        return list(self._bag)

    def save(self):
        return _HeroMemo(self._coins, list(self._bag))

    def load(self, memo):
        self._coins = memo.coins
        self._bag = list(memo.bag)


class SaveShelf:
    def __init__(self, limit):
        self._limit = limit
        self._saves = {}  # slot -> memo, oldest first
        self._locked = set()

    def save(self, slot, game):
        memo = game.save()
        if slot in self._locked:
            return "locked"
        filled = slot in self._saves
        if filled:
            del self._saves[slot]
        elif len(self._saves) == self._limit:
            free = [s for s in self._saves if s not in self._locked]
            if not free:
                return "full"
            del self._saves[free[0]]
        self._saves[slot] = memo
        return "replaced" if filled else "saved"

    def load(self, slot, game):
        if slot not in self._saves:
            return False
        game.load(self._saves[slot])
        return True

    def lock(self, slot):
        if slot in self._saves:
            self._locked.add(slot)
        return slot in self._saves

    def unlock(self, slot):
        self._locked.discard(slot)
        return slot in self._saves

    def slots(self):
        return list(self._saves)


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
