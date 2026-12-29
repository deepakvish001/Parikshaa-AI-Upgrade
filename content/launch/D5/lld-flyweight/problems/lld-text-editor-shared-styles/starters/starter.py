class Style:
    def name(self):
        raise NotImplementedError


class StyleMaker:
    def make(self, font, size):
        raise NotImplementedError

    def drop(self, style):
        raise NotImplementedError


class StylePool:
    def __init__(self, maker):
        pass  # TODO

    def size(self):
        return 0


class StyledText:
    def __init__(self, pool):
        pass

    def append(self, text, font, size):
        pass

    def format(self, first, last, font, size):
        return False

    def erase(self, first, last):
        return False

    def runs(self):
        return []


# ---- The program around your classes. ----
class LiveStyle(Style):
    def __init__(self, text):
        self.text = text

    def name(self):
        return self.text


class CountingMaker(StyleMaker):
    made = dropped = 0

    def make(self, font, size):
        self.made += 1
        return LiveStyle(f"{font}/{size}")

    def drop(self, style):
        self.dropped += 1
        style.text = "gone"


def main():
    maker = CountingMaker()
    pool = StylePool(maker)
    text = StyledText(pool)
    texts = {"main": text}
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "text":
            if a[0] not in texts:
                texts[a[0]] = StyledText(pool)
            text = texts[a[0]]
        elif name == "append":
            text.append(a[0], a[1], int(a[2]))
        elif name == "format":
            print("yes" if text.format(int(a[0]), int(a[1]), a[2], int(a[3])) else "no")
        elif name == "erase":
            print("yes" if text.erase(int(a[0]), int(a[1])) else "no")
        elif name == "runs":
            print(" ".join(text.runs()) or "-")
        else:
            print(maker.made, maker.dropped, pool.size())


main()
