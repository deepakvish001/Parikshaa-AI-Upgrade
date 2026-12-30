class Booths:
    def __init__(self):
        # TODO: the row, and where the turn stands
        pass

    def open(self, name):
        pass

    def close(self, name):
        pass

    def send(self):
        return None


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
