class Desk:
    def next_number(self):
        raise NotImplementedError


class Parcel:
    def __init__(self, desk, weight):
        if not 1 <= weight <= 30:
            raise ValueError("weight")
        self._weight = weight
        self._number = desk.next_number()

    def number(self):
        return self._number

    def charge(self):
        return 40 * self._weight


class FragileParcel(Parcel):
    def __init__(self, desk, weight, layers):
        self._weight = weight
        self._number = desk.next_number()
        if layers < 2:
            raise ValueError("layers")
        self._layers = layers

    def charge(self):
        return super().charge() + 15 * self._layers


class ColdParcel(Parcel):
    def __init__(self, desk, weight, hours):
        super().__init__(desk, weight)
        if not 1 <= hours <= 48:
            raise ValueError("hours")
        self._hours = hours

    def charge(self):
        return super().charge() + 5 * self._hours


# ---- The program around your classes. ----
class CountingDesk(Desk):
    def __init__(self):
        self.given = 0

    def next_number(self):
        self.given += 1
        return self.given


class GiftParcel(FragileParcel):
    def __init__(self, desk, weight, layers, ribbon):
        super().__init__(desk, weight, layers)
        if not 1 <= ribbon <= 9:
            raise ValueError("ribbon")

    def charge(self):
        return super().charge() + 10


def main():
    kinds = {"plain": Parcel, "fragile": FragileParcel, "cold": ColdParcel, "gift": GiftParcel}
    desk = CountingDesk()
    for _ in range(int(input())):
        word, *rest = input().split()
        if word == "given":
            print(desk.given)
            continue
        try:
            parcel = kinds[word](desk, *[int(x) for x in rest])
            print(parcel.number(), parcel.charge())
        except ValueError as error:
            print("refused", error)


main()
