class Readable:
    def lines(self):
        raise NotImplementedError


class Writable(Readable):
    def add(self, line):
        raise NotImplementedError

    def replace(self, number, line):
        raise NotImplementedError


class Draft(Writable):
    def __init__(self):
        self._lines = []

    def lines(self):
        return self._lines

    def add(self, line):
        self._lines.append(line)

    def replace(self, number, line):
        if not 1 <= number <= len(self._lines):
            return False
        self._lines[number - 1] = line
        return True


class SealedCopy(Draft):
    def __init__(self, source):
        self._lines = source.lines()

    def add(self, line):
        raise ValueError("this paper is sealed")

    def replace(self, number, line):
        raise ValueError("this paper is sealed")


class LiveView(Draft):
    def __init__(self, source):
        self._source = source

    def lines(self):
        return self._source.lines()

    def add(self, line):
        raise ValueError("this is only a view")

    def replace(self, number, line):
        raise ValueError("this is only a view")


class Shelf:
    def add(self, name, paper):
        pass  # TODO

    def with_word(self, word):
        return []


# ---- The program around your classes. ----
class Notice(Readable):
    def __init__(self, k):
        self.k = k

    def lines(self):
        return [f"notice {i}" for i in range(1, self.k + 1)]


def main():
    papers, shelf = {}, Shelf()
    for _ in range(int(input())):
        what, name, *rest = input().split(" ", 2)
        more = rest[0] if rest else ""
        if what in ("draft", "seal", "view", "notice"):
            if what == "draft":
                paper = Draft()
            elif what == "notice":
                paper = Notice(int(more))
            else:
                paper = (SealedCopy if what == "seal" else LiveView)(papers[more])
            papers[name] = paper
            shelf.add(name, paper)
        elif what == "read":
            print(" / ".join(papers[name].lines()) or "-")
        elif what == "scribble":
            papers[name].lines().insert(0, "scribble")
        elif what == "find":
            print(" ".join(shelf.with_word(name)) or "-")
        elif not isinstance(papers[name], Writable):
            print("read-only")
        else:
            try:
                if what == "write":
                    papers[name].add(more)
                    print("added")
                else:
                    number, text = more.split(" ", 1)
                    print("done" if papers[name].replace(int(number), text) else "no-line")
            except ValueError:
                print("broken")


main()
