import heapq


class Notes:
    def __init__(self, shelf):
        self.shelf = shelf
        self.notes = {}      # name -> [end, views left or None, number on the shelf]
        self.numbers = {}    # text -> its number on the shelf
        self.users = {}      # number -> how many notes point to it
        self.ends = []       # heap of (end, name); a pair may be out of date

    def let_go(self, name):
        """Takes the note out; its text leaves the shelf with the last note that uses it."""
        number = self.notes.pop(name)[2]
        self.users[number] -= 1
        if self.users[number] == 0:
            del self.users[number]
            del self.numbers[self.shelf.get(number)]
            self.shelf.drop(number)

    def live(self, now, name):
        """The live note with this name, or None. A note found past its end is let go."""
        note = self.notes.get(name)
        if note is not None and note[0] <= now:
            self.let_go(name)
            return None
        return note

    def add(self, now, name, text, life, views):
        if self.live(now, name) is not None:
            return False
        if text not in self.numbers:
            self.numbers[text] = self.shelf.put(text)
        number = self.numbers[text]
        self.users[number] = self.users.get(number, 0) + 1
        self.notes[name] = [now + life, views or None, number]
        heapq.heappush(self.ends, (now + life, name))
        return True

    def open(self, now, name):
        note = self.live(now, name)
        if note is None:
            return None
        text = self.shelf.get(note[2])
        if note[1] is not None:
            same = [k for k, other in self.notes.items() if other[2] == note[2] and other[1]]
            for k in same:
                self.notes[k][1] -= 1
                if self.notes[k][1] == 0:
                    self.let_go(k)
        return text

    def keep(self, now, name, life):
        note = self.live(now, name)
        if note is None:
            return False
        note[0] = now + life
        heapq.heappush(self.ends, (now + life, name))
        return True

    def sweep(self, now):
        while self.ends and self.ends[0][0] <= now:
            _, name = heapq.heappop(self.ends)
            self.live(now, name)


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
