class Desk:
    def next_number(self):
        raise NotImplementedError


class Parcel:
    def __init__(self, desk, weight):
        pass  # TODO

    def number(self):
        return 0

    def charge(self):
        return 0


class FragileParcel(Parcel):
    def __init__(self, desk, weight, layers):
        pass

    def charge(self):
        return 0


class ColdParcel(Parcel):
    def __init__(self, desk, weight, hours):
        pass

    def charge(self):
        return 0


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
