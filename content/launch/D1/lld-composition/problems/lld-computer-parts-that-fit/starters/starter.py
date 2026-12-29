class Part:
    def name(self):
        raise NotImplementedError

    def kind(self):
        raise NotImplementedError

    def watts(self):
        raise NotImplementedError

    def refusal(self, computer):
        raise NotImplementedError


class Computer:
    def __init__(self, socket, slots, supply):
        pass  # TODO

    def socket(self):
        return ""

    def slots(self):
        return 0

    def add(self, part):
        return ""

    def remove(self, name):
        return False

    def count_of(self, kind):
        return 0

    def power_need(self):
        return 0

    def names(self):
        return []


class Processor(Part):
    def __init__(self, name, watts, socket):
        pass

    def name(self):
        return ""

    def kind(self):
        return "processor"

    def watts(self):
        return 0

    def refusal(self, computer):
        return ""


class Memory(Part):
    def __init__(self, name, watts):
        pass

    def name(self):
        return ""

    def kind(self):
        return "memory"

    def watts(self):
        return 0

    def refusal(self, computer):
        return ""


# ---- The program around your classes. ----
class Fan(Part):
    def __init__(self, name, watts):
        self._name, self.now = name, watts

    def name(self):
        return self._name

    def kind(self):
        return "fan"

    def watts(self):
        return self.now

    def refusal(self, computer):
        return "" if computer.count_of("processor") else "cold"


def main():
    pcs, fans = {}, {}
    for _ in range(int(input())):
        name, c, *a = input().split()
        if name == "pc":
            pcs[c] = Computer(a[0], int(a[1]), int(a[2]))
            fans[c] = {}
        elif name == "cpu":
            print(pcs[c].add(Processor(a[0], int(a[1]), a[2])))
        elif name == "ram":
            print(pcs[c].add(Memory(a[0], int(a[1]))))
        elif name == "fan":
            fan = Fan(a[0], int(a[1]))
            word = pcs[c].add(fan)
            if word == "ok":
                fans[c][a[0]] = fan
            print(word)
        elif name == "speed":
            if a[0] in fans[c]:
                fans[c][a[0]].now = int(a[1])
        elif name == "remove":
            print("yes" if pcs[c].remove(a[0]) else "no")
        elif name == "need":
            print(pcs[c].power_need())
        elif name == "count":
            print(pcs[c].count_of(a[0]))
        else:
            print(" ".join(pcs[c].names()) or "-")


main()
