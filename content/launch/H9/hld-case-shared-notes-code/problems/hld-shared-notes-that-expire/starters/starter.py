class Notes:
    def __init__(self, shelf):
        # TODO: keep what you need
        pass

    def add(self, now, name, text, life, views):
        return True

    def open(self, now, name):
        return None

    def keep(self, now, name, life):
        return False

    def sweep(self, now):
        pass


# ---- The program around your class. ----
class Shelf:
    """Holds texts by number. It does not look whether a text is there already."""

    def __init__(self):
        self.texts = {}
        self.last = 0

    def put(self, text):
        self.last += 1
        self.texts[self.last] = text
        return self.last

    def get(self, number):
        return self.texts.get(number)

    def drop(self, number):
        self.texts.pop(number, None)


def main():
    q = int(input())
    shelf = Shelf()
    notes = Notes(shelf)
    for _ in range(q):
        words = input().split()
        now = int(words[1])
        if words[0] == "add":
            ok = notes.add(now, words[2], words[3], int(words[4]), int(words[5]))
            print("added" if ok else "busy")
        elif words[0] == "open":
            text = notes.open(now, words[2])
            print("none" if text is None else text)
        elif words[0] == "keep":
            print("kept" if notes.keep(now, words[2], int(words[3])) else "none")
        else:
            notes.sweep(now)
            print(len(shelf.texts), sum(len(t) for t in shelf.texts.values()))


main()
