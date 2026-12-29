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
        pass  # TODO

    def line1(self):
        return ""

    def line2(self):
        return ""

    def set_lines(self, line1, line2):
        pass

    def house(self):
        return ""

    def street(self):
        return ""

    def town(self):
        return ""

    def pin(self):
        return 0

    def change(self, field, value):
        return False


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
