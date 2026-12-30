import heapq


class Retrier:
    def __init__(self, first, cap, tries):
        # TODO: the settings, the waiting cards and the parked ones
        pass

    def add(self, now, name):
        pass

    def take(self, now):
        return None

    def result(self, now, name, what):
        pass

    def parked(self):
        return []

    def again(self, now):
        pass


# ---- The program around your class. ----
def main():
    q = int(input())
    retrier = Retrier(*[int(x) for x in input().split()])
    out = []
    for _ in range(q - 1):
        words = input().split()
        kind, now = words[0], int(words[1])
        if kind == "add":
            retrier.add(now, words[2])
        elif kind == "take":
            name = retrier.take(now)
            if name is not None:
                out.append(name)
            print("try", "-" if name is None else name)
        elif kind == "parked":
            print("parked", " ".join(retrier.parked()) or "-")
        elif kind == "again":
            retrier.again(now)
        elif out:
            retrier.result(now, out.pop(0), kind)


main()
