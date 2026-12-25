import sys
import heapq


class WalletBook:
    # open and pay and close and bal return the balance to print, or a negative code:
    # -1 UNKNOWN, -2 EXISTS, -3 LOW. open returns 0 when it works.
    # add the data you need
    def open(self, key, x):
        # TODO: your code here
        return 0

    def pay(self, key, x):
        # TODO: your code here
        return 0

    def close(self, key):
        # TODO: your code here
        return 0

    def bal(self, key):
        # TODO: your code here
        return 0

    def bonus(self, v):
        # return the number of open wallets
        # TODO: your code here
        return 0

    def floor(self, f):
        # return (wallets raised, money added)
        # TODO: your code here
        return 0, 0

    def total(self):
        # TODO: your code here
        return 0


def main():
    data = sys.stdin.read().split()
    book = WalletBook()
    errors = {-1: "UNKNOWN", -2: "EXISTS", -3: "LOW"}
    out = []
    at = 2
    for key in range(1, int(data[0]) + 1):  # the wallets that are already open
        book.open(key, int(data[at]))
        at += 1
    for _ in range(int(data[1])):
        op = data[at]
        at += 1
        if op == "TOTAL":
            out.append(str(book.total()))
            continue
        a = int(data[at])
        at += 1
        if op == "BONUS":
            out.append(str(book.bonus(a)))
        elif op == "FLOOR":
            count, added = book.floor(a)
            out.append(f"{count} {added}")
        elif op == "OPEN":
            r = book.open(a, int(data[at]))
            at += 1
            out.append("OK" if r == 0 else errors[r])
        else:
            if op == "PAY":
                r = book.pay(a, int(data[at]))
                at += 1
            elif op == "CLOSE":
                r = book.close(a)
            else:
                r = book.bal(a)
            out.append(errors[r] if r < 0 else str(r))
    print("\n".join(out))


main()
