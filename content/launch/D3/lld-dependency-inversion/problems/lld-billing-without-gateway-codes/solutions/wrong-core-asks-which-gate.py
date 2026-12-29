from enum import Enum


class PayResult(Enum):
    PAID = 1
    TRY_LATER = 2
    REFUSED = 3


class PaymentGate:
    def pay(self, bill, amount):
        raise NotImplementedError


class SwiftPay:
    def charge(self, ref, paise):
        raise NotImplementedError


class BankPost:
    def post(self, rupees, ref):
        raise NotImplementedError


class SwiftPayGate(PaymentGate):
    def __init__(self, api):
        self._api = api

    def pay(self, bill, amount):
        code = self._api.charge(bill, amount * 100)
        if code == 0:
            return PayResult.PAID
        return PayResult.TRY_LATER if code in (91, 96) else PayResult.REFUSED


class BankPostGate(PaymentGate):
    def __init__(self, api):
        self._api = api

    def pay(self, bill, amount):
        word = self._api.post(amount, bill)
        if word == "done":
            return PayResult.PAID
        return PayResult.TRY_LATER if word in ("busy", "offline") else PayResult.REFUSED


class Billing:
    def __init__(self, gate):
        self._gate = gate
        self._paid = set()
        self._collected = 0

    def charge(self, bill, amount):
        if bill in self._paid:
            return "already"
        for _ in range(3):
            result = self._gate.pay(bill, amount)
            if result is PayResult.PAID:
                self._paid.add(bill)
                self._collected += amount
                return "paid"
            if result is PayResult.REFUSED:
                return "refused"
            if not isinstance(self._gate, SwiftPayGate):
                return "later"
        return "later"

    def collected(self):
        return self._collected


# ---- The program around your classes. ----
answers = []


def answer(usual):
    return answers.pop(0) if answers else usual


class SwiftLine(SwiftPay):
    def charge(self, ref, paise):
        code = int(answer("0"))
        print(f"swift {ref} {paise}: {code}")
        return code


class BankLine(BankPost):
    def post(self, rupees, ref):
        word = answer("done")
        print(f"bank {rupees} {ref}: {word}")
        return word


class CashDesk(PaymentGate):
    def pay(self, bill, amount):
        word = answer("paid")
        print(f"cash {bill} {amount}: {word}")
        return {"paid": PayResult.PAID, "later": PayResult.TRY_LATER}.get(word, PayResult.REFUSED)


def main():
    billing = None
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "use":
            answers.clear()
            if a[0] == "swift":
                billing = Billing(SwiftPayGate(SwiftLine()))
            elif a[0] == "bank":
                billing = Billing(BankPostGate(BankLine()))
            else:
                billing = Billing(CashDesk())
        elif name == "next":
            answers.extend(a[1:])
        elif name == "charge":
            print(billing.charge(a[0], int(a[1])))
        else:
            print(billing.collected())


main()
