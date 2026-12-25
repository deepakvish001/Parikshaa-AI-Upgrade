import sys


class Kitty:
    def __init__(self):
        pass

    def add(self, name):
        # TODO: your code here
        return ""

    def bill(self, payer, amount, people):
        # TODO: your code here
        return ""

    def cancel(self, bill_id):
        # TODO: your code here
        return ""

    def pay(self, a, b, x):
        # TODO: your code here
        return ""

    def balance_of(self, name):
        # TODO: your code here
        return ""

    def top(self):
        # TODO: your code here
        return ""


def main():
    data = iter(sys.stdin.read().split())
    kitty = Kitty()
    out = []
    for _ in range(int(next(data))):
        command = next(data)
        if command == "ADD":
            out.append(kitty.add(next(data)))
        elif command == "BILL":
            payer, amount, k = next(data), int(next(data)), int(next(data))
            out.append(kitty.bill(payer, amount, [next(data) for _ in range(k)]))
        elif command == "CANCEL":
            out.append(kitty.cancel(int(next(data))))
        elif command == "PAY":
            a, b, x = next(data), next(data), int(next(data))
            out.append(kitty.pay(a, b, x))
        elif command == "BALANCE":
            out.append(kitty.balance_of(next(data)))
        else:
            out.append(kitty.top())
    print("\n".join(out))


main()
