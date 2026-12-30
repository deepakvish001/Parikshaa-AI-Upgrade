class Booths:
    def __init__(self):
        self.row = []
        self.turn = 0

    def open(self, name):
        if name not in self.row:
            self.row.append(name)

    def close(self, name):
        if name not in self.row:
            return
        place = self.row.index(name)
        self.row.pop(place)
        if place < self.turn:
            self.turn -= 1
        if self.turn == len(self.row):
            self.turn = 0

    def send(self):
        if not self.row:
            return None
        if self.turn >= len(self.row):
            self.turn = 0
        self.turn += 1
        return self.row[self.turn - 1]


# ---- The program around your class. ----
def main():
    booths = Booths()
    for _ in range(int(input())):
        word = input().split()
        if word[0] == "open":
            booths.open(word[1])
        elif word[0] == "close":
            booths.close(word[1])
        else:
            name = booths.send()
            print("wait" if name is None else name)


main()
