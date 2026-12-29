class Voucher:
    def __init__(self, code, worth):
        pass  # TODO

    def redeem(self, attempt):
        return 0

    def state(self):
        return ""

    def label(self):
        return ""

    def same_code(self, other):
        return False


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
