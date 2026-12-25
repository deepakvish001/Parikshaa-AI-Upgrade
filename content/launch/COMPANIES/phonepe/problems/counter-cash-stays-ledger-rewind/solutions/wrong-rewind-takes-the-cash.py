import sys


class Ledger:
    def __init__(self, n):
        self.bal = [0] * (n + 1)
        self.size = 1
        while self.size < n:
            self.size *= 2
        self.tree = [0] * (2 * self.size)
        for i in range(n):
            self.tree[self.size + i] = i + 1
        for node in range(self.size - 1, 0, -1):
            self.tree[node] = self.tree[2 * node]
        self.sends = []
        self.state = []
        self.log = []
        self.marks = []
        self.named = {}

    def change(self, a, by):
        bal, tree = self.bal, self.tree
        bal[a] += by  # viz: change
        node = (self.size + a - 1) // 2
        while node:
            left, right = tree[2 * node], tree[2 * node + 1]
            tree[node] = right if right and bal[right] > bal[left] else left
            node //= 2

    def find_mark(self, name):
        positions = self.named.get(name)
        return positions[-1] if positions else -1

    def cut_marks(self, keep):
        while len(self.marks) > keep:
            name, _ = self.marks.pop()
            self.named[name].pop()

    def cash(self, a, x):
        self.change(a, x)
        self.log.append((2, (a, x)))
        return str(self.bal[a])

    def send(self, a, b, x):
        if a == b:
            return "ERROR same_account"
        if self.bal[a] < x:
            return "ERROR low_balance"
        self.change(a, -x)
        self.change(b, x)
        self.sends.append((a, b, x))
        self.state.append(1)
        self.log.append((0, len(self.sends) - 1))
        return "OK %d" % len(self.sends)

    def reverse(self, transfer_id):
        i = transfer_id - 1
        if i >= len(self.sends) or self.state[i] != 1:
            return "ERROR no_transfer"
        a, b, x = self.sends[i]
        if self.bal[b] < x:
            return "ERROR low_balance"
        self.change(b, -x)
        self.change(a, x)
        self.state[i] = 0
        self.log.append((1, i))
        return "OK"

    def mark(self, name):
        self.named.setdefault(name, []).append(len(self.marks))
        self.marks.append((name, len(self.log)))
        return "OK"

    def back(self, name):
        at = self.find_mark(name)
        if at < 0:
            return "ERROR no_mark"
        length = self.marks[at][1]
        self.cut_marks(at + 1)
        undone = 0
        while len(self.log) > length:
            kind, i = self.log.pop()
            if kind == 2:
                self.change(i[0], -i[1])
                continue
            a, b, x = self.sends[i]
            if kind == 0:
                self.change(b, -x)
                self.change(a, x)
                self.state[i] = 0
            else:
                self.change(a, -x)
                self.change(b, x)
                self.state[i] = 1
            undone += 1
        return "OK %d" % undone

    def drop(self, name):
        at = self.find_mark(name)
        if at < 0:
            return "ERROR no_mark"
        self.cut_marks(at)
        return "OK"

    def balance(self, a):
        return str(self.bal[a])

    def rich(self):
        best = self.tree[1]
        return "%d %d" % (best, self.bal[best])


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
