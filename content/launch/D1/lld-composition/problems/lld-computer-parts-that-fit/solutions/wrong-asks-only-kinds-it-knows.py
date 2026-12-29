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
        self._socket, self._slots, self._supply = socket, slots, supply
        self._parts = []

    def socket(self):
        return self._socket

    def slots(self):
        return self._slots

    def _find(self, name):
        return next((p for p in self._parts if p.name() == name), None)

    def add(self, part):
        if self._find(part.name()):
            return "twice"
        problem = part.refusal(self) if isinstance(part, (Processor, Memory)) else ""
        if problem:
            return problem
        if self.power_need() + part.watts() > self._supply:
            return "power"
        self._parts.append(part)
        return "ok"

    def remove(self, name):
        part = self._find(name)
        if part is None:
            return False
        self._parts.remove(part)
        return True

    def count_of(self, kind):
        return sum(p.kind() == kind for p in self._parts)

    def power_need(self):
        return sum(p.watts() for p in self._parts)

    def names(self):
        return [p.name() for p in self._parts]


class Processor(Part):
    def __init__(self, name, watts, socket):
        self._name, self._watts, self._socket = name, watts, socket

    def name(self):
        return self._name

    def kind(self):
        return "processor"

    def watts(self):
        return self._watts

    def refusal(self, computer):
        if computer.socket() != self._socket:
            return "socket"
        return "full" if computer.count_of("processor") >= 1 else ""


class Memory(Part):
    def __init__(self, name, watts):
        self._name, self._watts = name, watts

    def name(self):
        return self._name

    def kind(self):
        return "memory"

    def watts(self):
        return self._watts

    def refusal(self, computer):
        return "full" if computer.count_of("memory") >= computer.slots() else ""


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
