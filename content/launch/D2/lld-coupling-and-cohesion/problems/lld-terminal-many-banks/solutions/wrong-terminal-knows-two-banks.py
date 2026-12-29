class NorthLine:
    def swipe(self, card, paise):
        raise NotImplementedError


class SouthLine:
    def transfer(self, rupees, card):
        raise NotImplementedError


class Gateway:
    def charge(self, card, rupees):
        raise NotImplementedError


class NorthGateway(Gateway):
    def __init__(self, line):
        self._line = line

    def charge(self, card, rupees):
        code = self._line.swipe(card, rupees * 100)
        if code == 0:
            return "paid"
        return "busy" if code in (91, 96) else "declined"


class SouthGateway(Gateway):
    def __init__(self, line):
        self._line = line

    def charge(self, card, rupees):
        word = self._line.transfer(rupees, card)
        return {"done": "paid", "wait": "busy"}.get(word, "declined")


class Terminal:
    def __init__(self, gateway, tries):
        self._gateway, self._tries, self._takings = gateway, tries, 0

    def pay(self, card, rupees):
        if not isinstance(self._gateway, (NorthGateway, SouthGateway)):
            return "declined"
        for _ in range(self._tries):
            answer = self._gateway.charge(card, rupees)
            if answer != "busy":
                break
        if answer == "paid":
            self._takings += rupees
        return answer

    def use(self, gateway):
        self._gateway = gateway

    def takings(self):
        return self._takings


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
