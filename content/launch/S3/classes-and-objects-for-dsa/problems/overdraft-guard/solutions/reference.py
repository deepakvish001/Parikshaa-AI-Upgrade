import sys

out = []


class Account:
    """The balance is changed only by deposit() and withdraw(); withdraw() refuses an overdraft."""

    def __init__(self):
        self._balance = 0          # the leading _ says: do not touch from outside

    def deposit(self, x):
        self._balance += x

    def withdraw(self, x):
        if x > self._balance:      # more than the balance: refuse, change nothing
            return False
        self._balance -= x         # x == balance is allowed and leaves 0
        return True

    def get_balance(self):
        return self._balance


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    accounts = [Account() for _ in range(n + 1)]   # index 0 is unused
    rejected = 0
    for j in range(q):
        op, i, x = data[2 + 3 * j], int(data[3 + 3 * j]), int(data[4 + 3 * j])
        a = accounts[i]
        if op == b"dep":
            a.deposit(x)
            bal = a.get_balance()                  # viz: dep
        elif a.withdraw(x):
            bal = a.get_balance()                  # viz: paid
        else:
            rejected += 1                          # viz: reject
    out.append(" ".join(str(accounts[i].get_balance()) for i in range(1, n + 1)))   # viz: answer
    out.append(str(rejected))
    sys.stdout.write("\n".join(out) + "\n")


main()
