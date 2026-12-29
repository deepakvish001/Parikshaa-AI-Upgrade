class NorthLine:
    def swipe(self, card, paise):
        raise NotImplementedError


class SouthLine:
    def transfer(self, rupees, card):
        raise NotImplementedError


class Gateway:
    def charge(self, card, rupees):
        raise NotImplementedError


class OldTerminal:
    def __init__(self, line, tries):
        self.line = line
        self.tries = tries
        self.sum = 0

    def pay(self, card, rupees):
        for _ in range(self.tries):
            code = self.line.swipe(card, rupees * 100)
            if code == 0:
                self.sum += rupees
                return "paid"
            if code != 91 and code != 96:
                return "declined"
        return "busy"

    def takings(self):
        return self.sum
# TODO: keep each bank's codes in its own gateway; then OldTerminal can go
class NorthGateway(Gateway):
    def __init__(self, line):
        pass

    def charge(self, card, rupees):
        return "declined"


class SouthGateway(Gateway):
    def __init__(self, line):
        pass

    def charge(self, card, rupees):
        return "declined"


class Terminal:
    def __init__(self, gateway, tries):
        pass

    def pay(self, card, rupees):
        return "declined"

    def use(self, gateway):
        pass

    def takings(self):
        return 0


# ---- The program around your classes. ----
class FakeNorth(NorthLine):
    answers = []

    def swipe(self, card, paise):
        print("north", card, paise)
        return int(self.answers.pop(0)) if self.answers else 0


class FakeSouth(SouthLine):
    answers = []

    def transfer(self, rupees, card):
        print("south", rupees, card)
        return self.answers.pop(0) if self.answers else "done"


class SlipGateway(Gateway):
    busy = 0

    def charge(self, card, rupees):
        print("slip", card, rupees)
        if self.busy > 0:
            self.busy -= 1
            return "busy"
        return "paid" if rupees <= 500 else "declined"


def main():
    north, south, slip = FakeNorth(), FakeSouth(), SlipGateway()
    gateways = {"north": NorthGateway(north), "south": SouthGateway(south), "slip": slip}
    terminals = {}
    for _ in range(int(input())):
        kind, *a = input().split()
        if kind == "north":
            north.answers.extend(a)
        elif kind == "south":
            south.answers.extend(a)
        elif kind == "slip":
            slip.busy += int(a[0])
        elif kind == "open":
            terminals[a[0]] = Terminal(gateways[a[1]], int(a[2]))
        elif kind == "use":
            terminals[a[0]].use(gateways[a[1]])
        elif kind == "pay":
            print(terminals[a[0]].pay(a[1], int(a[2])))
        else:
            print(terminals[a[0]].takings())


main()
