class TreeModel:
    def draw(self, x, y, height):
        raise NotImplementedError


class Loader:
    def load(self, species, colour):
        raise NotImplementedError


class ModelStore:
    def __init__(self, loader):
        self._loader = loader
        self._models = {}

    def get(self, species, colour):
        key = (species, colour)
        if key not in self._models:
            self._models[key] = self._loader.load(species, colour)
        return self._models[key]

    def made(self):
        return len(self._models)


class Tree:
    def __init__(self, species, colour, height):
        self.species, self.colour, self.height = species, colour, height


class Forest:
    def __init__(self, store):
        self._store = store
        self._trees = {}
        self._drawn = 0

    def plant(self, x, y, species, colour, height):
        if (x, y) in self._trees:
            return False
        self._store.get(species, colour)
        self._trees[(x, y)] = Tree(species, colour, height)
        return True

    def cut(self, x, y):
        return self._trees.pop((x, y), None) is not None

    def grow(self, by):
        for tree in self._trees.values():
            tree.height += by

    def draw(self, x1, y1, x2, y2):
        texts = []
        for (x, y), tree in self._trees.items():
            if x1 <= x <= x2 and y1 <= y <= y2:
                model = self._store.get(tree.species, tree.colour)
                texts.append(model.draw(x, y, tree.height))
        self._drawn += len(texts)
        return texts

    def drawn(self):
        return self._drawn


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
