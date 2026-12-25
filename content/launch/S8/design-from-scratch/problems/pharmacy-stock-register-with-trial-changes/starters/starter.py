import sys


class StockRegister:
    def __init__(self):
        pass


    def set(self, med, qty):
        pass

    def remove(self, med):
        pass

    def get(self, med):
        return -1

    def stocked(self):
        return 0

    def begin(self):
        pass

    def rollback(self):
        return 0

    def commit(self):
        return 0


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
