import sys


class Wallet:
    def __init__(self):
        # TODO: your state here
        pass

    def open(self, u):
        return ""

    def add(self, u, a):
        return ""

    def gift(self, u, a):
        return ""

    def pay(self, p, u, a):
        return ""

    def refund(self, p, a):
        return ""

    def send(self, u, v, a):
        return ""

    def balance(self, u):
        return ""


def main():
    data = sys.stdin.read().split("\n")
    wallet = Wallet()
    calls = {"OPEN": wallet.open, "ADD": wallet.add, "GIFT": wallet.gift, "PAY": wallet.pay,
             "REFUND": wallet.refund, "SEND": wallet.send, "BALANCE": wallet.balance}
    answers = []
    for i in range(1, int(data[0]) + 1):
        parts = data[i].split()
        answers.append(calls[parts[0]](*map(int, parts[1:])))  # viz: run
    print("\n".join(answers))


main()
