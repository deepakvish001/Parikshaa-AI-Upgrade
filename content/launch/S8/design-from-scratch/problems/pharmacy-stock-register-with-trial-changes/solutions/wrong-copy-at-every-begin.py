import sys


class StockRegister:
    def __init__(self):
        self.qty = [-1] * 100001
        self.held = 0
        self.log = []
        self.marks = []

    def _write(self, med, value):
        self.held += (value >= 0) - (self.qty[med] >= 0)
        self.qty[med] = value

    def set(self, med, qty):
        if self.marks:
            self.log.append((med, self.qty[med]))
        self._write(med, qty)  # viz: edit

    def remove(self, med):
        if self.marks:
            self.log.append((med, self.qty[med]))
        self._write(med, -1)  # viz: strike

    def get(self, med):
        return self.qty[med]  # viz: ask

    def stocked(self):
        return self.held

    def begin(self):
        self.copy = [x for x in self.qty]
        self.marks.append(len(self.log))  # viz: open

    def rollback(self):
        if not self.marks:
            return 0
        mark = self.marks.pop()
        while len(self.log) > mark:
            med, old = self.log.pop()
            self._write(med, old)  # viz: undo
        return 1

    def commit(self):
        if not self.marks:
            return 0
        self.marks.pop()
        if not self.marks:
            self.log.clear()
        return 1  # viz: keep


def main():
    data = iter(sys.stdin.read().split())
    reg = StockRegister()
    out = []
    for _ in range(int(next(data))):
        op = next(data)
        if op == "set":
            med = int(next(data))
            reg.set(med, int(next(data)))
        elif op == "remove":
            reg.remove(int(next(data)))
        elif op == "get":
            out.append(reg.get(int(next(data))))
        elif op == "stocked":
            out.append(reg.stocked())
        elif op == "begin":
            reg.begin()
        elif op == "rollback":
            out.append(reg.rollback())
        else:
            out.append(reg.commit())
    print(*out, sep="\n")


main()
