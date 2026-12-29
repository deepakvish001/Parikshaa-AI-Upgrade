class OldAddress:
    def line1(self):
        raise NotImplementedError

    def line2(self):
        raise NotImplementedError

    def set_lines(self, line1, line2):
        raise NotImplementedError


class NewAddress:
    def house(self):
        raise NotImplementedError

    def street(self):
        raise NotImplementedError

    def town(self):
        raise NotImplementedError

    def pin(self):
        raise NotImplementedError

    def change(self, field, value):
        raise NotImplementedError


class TwoWayAddress(OldAddress, NewAddress):
    def __init__(self, card):
        self._card = card
        self._copy = self._read()

    def line1(self):
        return self._card.line1()

    def line2(self):
        return self._card.line2()

    def set_lines(self, line1, line2):
        self._card.set_lines(line1, line2)

    def _parts(self):
        return self._copy

    def _read(self):
        house, street = self._card.line1().split(",")
        town, pin = self._card.line2().rsplit("-", 1)
        return {"house": house, "street": street, "town": town.lower(), "pin": pin}

    def house(self):
        return self._parts()["house"]

    def street(self):
        return self._parts()["street"]

    def town(self):
        return self._parts()["town"]

    def pin(self):
        return int(self._parts()["pin"])

    def change(self, field, value):
        parts = self._parts()
        if field not in parts:
            return False
        if field == "pin" and not (len(value) == 6 and value.isdigit() and value[0] != "0"):
            return False
        parts[field] = value
        self.set_lines(f"{parts['house']},{parts['street']}", f"{parts['town'].upper()}-{parts['pin']}")
        return True


# ---- The program around your classes. ----
class PaperCard(OldAddress):
    def __init__(self, line1, line2):
        self.lines, self.writes = (line1, line2), 0

    def line1(self):
        return self.lines[0]

    def line2(self):
        return self.lines[1]

    def set_lines(self, line1, line2):
        self.lines = (line1, line2)
        self.writes += 1


def old_office(address):
    return f"{address.line1()} {address.line2()}"


def new_office(address):
    return f"{address.house()} {address.street()} {address.town()} {address.pin()}"


def main():
    papers, cards = {}, {}
    for _ in range(int(input())):
        name, who, *a = input().split()
        if name == "card":
            papers[who] = PaperCard(a[0], a[1])
            cards[who] = TwoWayAddress(papers[who])
        elif name == "old":
            print(old_office(cards[who]))
        elif name == "new":
            print(new_office(cards[who]))
        elif name == "change":
            print("ok" if cards[who].change(a[0], a[1]) else "refused")
        elif name == "lines":
            cards[who].set_lines(a[0], a[1])
        elif name == "paper":
            papers[who].lines = (a[0], a[1])
        elif name == "wrap":
            cards[who] = TwoWayAddress(cards[who])
        else:
            print(papers[who].writes)


main()
