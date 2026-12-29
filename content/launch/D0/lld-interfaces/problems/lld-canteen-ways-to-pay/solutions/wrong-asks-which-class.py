class PayMethod:
    def pay(self, amount):
        raise NotImplementedError

    def left(self):
        raise NotImplementedError


class Cash(PayMethod):
    def __init__(self, in_hand):
        self._money = in_hand

    def pay(self, amount):
        if amount > self._money:
            return False
        self._money -= amount
        return True

    def left(self):
        return self._money


class Upi(PayMethod):
    def __init__(self, balance, limit):
        self._balance, self._limit = balance, limit

    def pay(self, amount):
        if amount > self._limit or amount > self._balance:
            return False
        self._balance -= amount
        return True

    def left(self):
        return self._balance


class Khata(PayMethod):
    def __init__(self, limit):
        self._limit, self._owed = limit, 0

    def pay(self, amount):
        if self._owed + amount > self._limit:
            return False
        self._owed += amount
        return True

    def left(self):
        return self._limit - self._owed


class Counter:
    def __init__(self):
        self._taken = 0
        self._refused = 0

    def collect(self, amount, method):
        paid = isinstance(method, (Cash, Upi, Khata)) and method.pay(amount)
        if paid:
            self._taken += amount
        else:
            self._refused += 1
        return paid

    def taken(self):
        return self._taken

    def refused(self):
        return self._refused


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
