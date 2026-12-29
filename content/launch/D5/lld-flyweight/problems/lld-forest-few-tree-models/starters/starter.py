class TreeModel:
    def draw(self, x, y, height):
        raise NotImplementedError


class Loader:
    def load(self, species, colour):
        raise NotImplementedError


class ModelStore:
    def __init__(self, loader):
        pass  # TODO

    def get(self, species, colour):
        return None

    def made(self):
        return 0


class Forest:
    def __init__(self, store):
        pass

    def plant(self, x, y, species, colour, height):
        return False

    def cut(self, x, y):
        return False

    def grow(self, by):
        pass

    def draw(self, x1, y1, x2, y2):
        return []

    def drawn(self):
        return 0


# ---- The program around your classes. ----
class Full(TreeModel):
    def __init__(self, species, colour):
        self._name = f"{colour}-{species}"

    def draw(self, x, y, height):
        return f"{self._name}@{x},{y},{height}"


class Shadow(TreeModel):
    def draw(self, x, y, height):
        return f"shadow@{x},{y},{height // 2}"


class NotingLoader(Loader):
    def __init__(self):
        self.notes = []

    def load(self, species, colour):
        self.notes.append(f"{species}:{colour}")
        return Shadow() if colour == "black" else Full(species, colour)


def main():
    loader = NotingLoader()
    store = ModelStore(loader)
    forest = Forest(store)
    forests = {"home": forest}
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "forest":
            if a[0] not in forests:
                forests[a[0]] = Forest(store)
            forest = forests[a[0]]
        elif name == "plant":
            print("yes" if forest.plant(int(a[0]), int(a[1]), a[2], a[3], int(a[4])) else "no")
        elif name == "cut":
            print("yes" if forest.cut(int(a[0]), int(a[1])) else "no")
        elif name == "grow":
            forest.grow(int(a[0]))
        elif name == "counts":
            print(store.made(), forest.drawn())
        else:
            print(" ".join(forest.draw(*map(int, a)) if name == "draw" else loader.notes) or "-")


main()
