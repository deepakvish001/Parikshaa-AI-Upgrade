class Disk:
    rates = {}
    reads = 0

    @staticmethod
    def read_all():
        Disk.reads += 1
        return Disk.rates


class RateBook:
    @classmethod
    def get_instance(cls):
        return cls()  # TODO

    @classmethod
    def is_made(cls):
        return False

    @classmethod
    def reset_for_tests(cls):
        pass

    def rate(self, item):
        return 0

    def change(self, item, rate):
        pass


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
