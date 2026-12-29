class Disk:
    rates = {}
    reads = 0

    @staticmethod
    def read_all():
        Disk.reads += 1
        return Disk.rates


class RateBook:
    _one = None

    def __init__(self):
        self._rates = dict(Disk.read_all())

    @classmethod
    def get_instance(cls):
        if cls._one is None:
            cls._one = cls()
        return cls._one

    @classmethod
    def is_made(cls):
        return cls._one is not None

    @classmethod
    def reset_for_tests(cls):
        if cls._one is not None:
            cls._one._rates = dict(Disk.read_all())

    def rate(self, item):
        return self._rates.get(item, 0)

    def change(self, item, rate):
        self._rates[item] = rate


# ---- The program around your classes. ----
def main():
    kept = None
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "disk":
            Disk.rates[a[0]] = int(a[1])
        elif name == "ask":
            print(RateBook.get_instance().rate(a[0]))
        elif name == "change":
            RateBook.get_instance().change(a[0], int(a[1]))
        elif name == "made":
            print("yes" if RateBook.is_made() else "no")
        elif name == "reset":
            RateBook.reset_for_tests()
        elif name == "reads":
            print(Disk.reads)
        elif name == "keep":
            kept = RateBook.get_instance()
        elif name == "kept":
            print(kept.rate(a[0]))
        else:
            print("yes" if kept is RateBook.get_instance() else "no")


main()
