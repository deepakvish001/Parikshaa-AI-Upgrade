class RandomSource:
    def next(self, limit):
        raise NotImplementedError


class SeededSource(RandomSource):
    def __init__(self, seed):
        pass  # TODO

    def next(self, limit):
        return 0


class LuckyDraw:
    def __init__(self, source):
        pass

    def enter(self, name, coupons):
        return 0

    def draw(self):
        return ""

    def winners(self):
        return []


# ---- The program around your classes. ----
class FixedSource(RandomSource):
    def __init__(self, numbers):
        self.numbers = numbers
        self.at = 0

    def next(self, limit):
        self.at += 1
        return self.numbers[(self.at - 1) % 3] % limit


class NotedSource(RandomSource):
    def __init__(self, inner):
        self.inner = inner
        self.asked = []

    def next(self, limit):
        self.asked.append(limit)
        return self.inner.next(limit)


def main():
    source = NotedSource(SeededSource(1))
    box = LuckyDraw(source)
    for _ in range(int(input())):
        name, *a = input().split()
        if name in ("seeded", "fixed"):
            numbers = [int(x) for x in a]
            source = NotedSource(SeededSource(numbers[0]) if name == "seeded" else FixedSource(numbers))
            box = LuckyDraw(source)
        elif name == "enter":
            print(box.enter(a[0], int(a[1])))
        elif name == "draw":
            print(box.draw())
        elif name == "winners":
            got = box.winners()
            print(" ".join(got) or "-")
            got.clear()
        else:
            print(" ".join(map(str, source.asked)) or "-")


main()
