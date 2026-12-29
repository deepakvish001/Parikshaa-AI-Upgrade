class Thali:
    def __init__(self, sabzi, rotis, rice, spice, curd, extras):
        self._sabzi, self._rotis, self._rice = sabzi, rotis, rice
        self._spice, self._curd, self._extras = spice, curd, list(extras)

    def show(self):
        price = 60 + 8 * self._rotis + 20 * len(self._extras)
        price += (30 if self._rice != "none" else 0) + (15 if self._curd else 0)
        curd, extras = "yes" if self._curd else "no", " ".join(self._extras) or "-"
        return f"{self._sabzi} rotis {self._rotis} rice {self._rice} spice {self._spice} curd {curd} extras {extras} price {price}"


class ThaliBuilder:
    def __init__(self, sabzi):
        pass  # TODO

    def rotis(self, count):
        return self

    def rice(self, kind):
        return self

    def spice(self, level):
        return self

    def curd(self, wanted):
        return self

    def extra(self, name):
        return self

    def build(self):
        return Thali("", 0, "", 0, False, [])


# ---- The program around your classes. ----
def main():
    tables = {t: ThaliBuilder("aloo") for t in "abc"}
    for _ in range(int(input())):
        name, t, *a = input().split()
        order = tables[t]
        if name == "new":
            tables[t] = ThaliBuilder(a[0])
        elif name == "rotis":
            order.rotis(int(a[0]))
        elif name == "rice":
            order.rice(a[0])
        elif name == "spice":
            order.spice(int(a[0]))
        elif name == "curd":
            order.curd(a[0] == "yes")
        elif name == "extra":
            order.extra(a[0])
        elif name == "light":
            order.rotis(0).rice("jeera").extra("salad")
        else:
            print(order.build().show())


main()
