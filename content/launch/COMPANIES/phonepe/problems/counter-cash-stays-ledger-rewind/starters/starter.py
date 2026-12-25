import sys


class Ledger:
    def __init__(self, n):
        pass

    def cash(self, a, x):
        # TODO: your code here
        return ""

    def send(self, a, b, x):
        # TODO: your code here
        return ""

    def reverse(self, transfer_id):
        # TODO: your code here
        return ""

    def mark(self, name):
        # TODO: your code here
        return ""

    def back(self, name):
        # TODO: your code here
        return ""

    def drop(self, name):
        # TODO: your code here
        return ""

    def balance(self, a):
        # TODO: your code here
        return ""

    def rich(self):
        # TODO: your code here
        return ""


def main():
    data = iter(sys.stdin.read().split())
    n, q = int(next(data)), int(next(data))
    ledger = Ledger(n)
    out = []
    for _ in range(q):
        command = next(data)
        if command == "CASH":
            a, x = int(next(data)), int(next(data))
            out.append(ledger.cash(a, x))
        elif command == "SEND":
            a, b, x = int(next(data)), int(next(data)), int(next(data))
            out.append(ledger.send(a, b, x))
        elif command == "REVERSE":
            out.append(ledger.reverse(int(next(data))))
        elif command == "MARK":
            out.append(ledger.mark(next(data)))
        elif command == "BACK":
            out.append(ledger.back(next(data)))
        elif command == "DROP":
            out.append(ledger.drop(next(data)))
        elif command == "BALANCE":
            out.append(ledger.balance(int(next(data))))
        else:
            out.append(ledger.rich())
    print("\n".join(out))


main()
