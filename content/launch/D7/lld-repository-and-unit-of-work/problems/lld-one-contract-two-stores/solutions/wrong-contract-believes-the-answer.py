class MemberRepository:
    def save(self, name, balance):
        raise NotImplementedError

    def find(self, name):
        raise NotImplementedError

    def remove(self, name):
        raise NotImplementedError

    def names(self):
        raise NotImplementedError


class Log:
    def append(self, line):
        raise NotImplementedError

    def lines(self):
        raise NotImplementedError


class MapRepository(MemberRepository):
    def __init__(self):
        self._balances = {}

    def save(self, name, balance):
        self._balances[name] = balance

    def find(self, name):
        return self._balances.get(name, -1)

    def remove(self, name):
        return self._balances.pop(name, None) is not None

    def names(self):
        return sorted(self._balances)


class LogRepository(MemberRepository):
    def __init__(self, log):
        self._log = log
        self._now = MapRepository()
        for line in log.lines():
            sign, name, *balance = line.split()
            if sign == "+":
                self._now.save(name, int(balance[0]))
            else:
                self._now.remove(name)

    def save(self, name, balance):
        self._now.save(name, balance)
        self._log.append(f"+ {name} {balance}")

    def find(self, name):
        return self._now.find(name)

    def remove(self, name):
        there = self._now.remove(name)
        if there:
            self._log.append(f"- {name}")
        return there

    def names(self):
        return self._now.names()


class RepositoryContract:
    def first_broken(self, repository):
        r = repository
        if r.find("nobody") != -1 or r.remove("nobody"):
            return "unknown"
        r.save("ravi", 10)
        r.save("ravi", 25)
        if r.find("ravi") != 25:
            return "replace"
        if not r.remove("ravi"):
            return "remove"
        if r.names():
            return "order"
        for name in ["zoya", "asha", "meena", "asha"]:
            r.save(name, 5)
        return "ok" if r.names() == ["asha", "meena", "zoya"] else "order"


# ---- The program around your classes. ----
class PaperLog(Log):
    def __init__(self):
        self._lines = []

    def append(self, line):
        self._lines.append(line)

    def lines(self):
        return list(self._lines)


class Zero(MapRepository):
    def find(self, name):
        return max(0, super().find(name))


class Liar(MapRepository):
    def remove(self, name):
        super().remove(name)
        return True


class Old(MapRepository):
    def save(self, name, balance):
        if self.find(name) == -1:
            super().save(name, balance)


class Keep(MapRepository):
    def remove(self, name):
        return self.find(name) != -1


class Adding(MapRepository):
    def __init__(self):
        super().__init__()
        self._added = []

    def save(self, name, balance):
        if self.find(name) == -1:
            self._added = [n for n in self._added if n != name] + [name]
        super().save(name, balance)

    def names(self):
        return [n for n in self._added if self.find(n) != -1]


def main():
    kinds = {"map": MapRepository, "log": lambda: LogRepository(PaperLog()), "zero": Zero,
             "liar": Liar, "old": Old, "keep": Keep, "adding": Adding}
    paper = PaperLog()
    both = [MapRepository(), LogRepository(paper)]
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "new":
            paper = PaperLog()
            both = [MapRepository(), LogRepository(paper)]
        elif name == "reopen":
            both[1] = LogRepository(paper)
        elif name == "save":
            for r in both:
                r.save(a[0], int(a[1]))
        elif name == "lines":
            lines = paper.lines()
            print(len(lines), *lines[-1:])
        elif name == "check":
            print(RepositoryContract().first_broken(kinds[a[0]]()))
        else:
            if name == "find":
                x, y = [str(r.find(a[0])) for r in both]
            elif name == "remove":
                x, y = ["yes" if r.remove(a[0]) else "no" for r in both]
            else:
                x, y = [" ".join(r.names()) or "-" for r in both]
            print(x if x == y else f"map {x} log {y}")


main()
