class PayMethod:
    def pay(self, amount):
        raise NotImplementedError

    def left(self):
        raise NotImplementedError


class Cash(PayMethod):
    def __init__(self, in_hand):
        pass  # TODO

    def pay(self, amount):
        return False

    def left(self):
        return 0


class Upi(PayMethod):
    def __init__(self, balance, limit):
        pass

    def pay(self, amount):
        return False

    def left(self):
        return 0


class Khata(PayMethod):
    def __init__(self, limit):
        pass

    def pay(self, amount):
        return False

    def left(self):
        return 0


class Counter:
    def collect(self, amount, method):
        return False

    def taken(self):
        return 0

    def refused(self):
        return 0


# ---- The program around your classes. ----
class Coupons(PayMethod):
    def __init__(self, count, worth):
        self.count, self.worth = count, worth

    def pay(self, amount):
        if self.count == 0 or amount > self.worth:
            return False
        self.count -= 1
        return True

    def left(self):
        return self.count * self.worth


def main():
    kinds = {"cash": Cash, "upi": Upi, "khata": Khata, "coupons": Coupons}
    counter, methods = Counter(), {}
    for _ in range(int(input())):
        word, *rest = input().split()
        if word in kinds:
            methods[rest[0]] = kinds[word](*map(int, rest[1:]))
        elif word == "bill":
            print("paid" if counter.collect(int(rest[1]), methods[rest[0]]) else "refused")
        elif word == "left":
            print(methods[rest[0]].left())
        else:
            print(counter.taken() if word == "taken" else counter.refused())


main()
