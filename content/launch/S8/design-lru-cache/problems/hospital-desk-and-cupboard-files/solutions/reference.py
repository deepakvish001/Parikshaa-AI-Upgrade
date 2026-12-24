import sys
from collections import OrderedDict


class FileDesk:
    def __init__(self, d, c):
        self.d = d
        self.c = c
        self.desk = OrderedDict()
        self.cupboard = OrderedDict()

    def open_file(self, patient):
        desk, cupboard = self.desk, self.cupboard
        where = 0
        if patient in desk:
            del desk[patient]
            where = 1
        elif patient in cupboard:
            del cupboard[patient]
            where = 2
        desk[patient] = True  # viz: put
        if len(desk) > self.d:
            old = desk.popitem(last=False)[0]
            cupboard[old] = True  # viz: down
            if len(cupboard) > self.c:
                cupboard.popitem(last=False)
        return where


def main():
    data = sys.stdin.read().split()
    d, c, q = int(data[0]), int(data[1]), int(data[2])
    files = FileDesk(d, c)
    out = [files.open_file(int(x)) for x in data[3:3 + q]]
    print(*out)


main()
