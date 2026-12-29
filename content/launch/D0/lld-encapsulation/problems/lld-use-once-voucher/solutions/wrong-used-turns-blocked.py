class Voucher:
    def __init__(self, code, worth):
        self._code = code
        self._worth = worth
        self._state = "fresh"
        self._wrong = 0

    def redeem(self, attempt):
        if self._state == "blocked":
            return 0
        if attempt == self._code:
            if self._state == "used":
                return 0
            self._state = "used"
            return self._worth
        self._wrong += 1
        if self._wrong == 3:
            self._state = "blocked"
        return 0

    def state(self):
        return self._state

    def label(self):
        return "*" * (len(self._code) - 2) + self._code[-2:]

    def same_code(self, other):
        return self._code == other._code


# ---- The program around your classes. ----
def main():
    vouchers = {}
    for _ in range(int(input())):
        name, who, *rest = input().split()
        if name == "make":
            vouchers[who] = Voucher(rest[0], int(rest[1]))
        elif name == "redeem":
            print(vouchers[who].redeem(rest[0]))
        elif name == "same":
            print("yes" if vouchers[who].same_code(vouchers[rest[0]]) else "no")
        else:
            print(vouchers[who].state() if name == "state" else vouchers[who].label())


main()
