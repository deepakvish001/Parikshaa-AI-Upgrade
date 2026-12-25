class Bill:
    def __init__(self):
        self.items = {}

    def put(self, name, qty):
        self.items[name] = self.items.get(name, 0) + qty

    def __add__(self, other):
        if not isinstance(other, Bill):
            return NotImplemented
        if not other.items:
            return self
        total = Bill()
        for bill in (self, other):
            for name, qty in bill.items.items():
                total.put(name, qty)
        return total

    def __eq__(self, other):
        if not isinstance(other, Bill):
            return NotImplemented
        return self.items == other.items

    def __str__(self):
        parts = [f"{name} x {self.items[name]}" for name in sorted(self.items)]
        return ", ".join(parts) if parts else "empty"


def main():
    k, q = map(int, input().split())
    bills = [Bill() for _ in range(k + 1)]
    for _ in range(q):
        p = input().split()
        op = p[0]
        if op == "put":
            bills[int(p[1])].put(p[2], int(p[3]))
            print("ok")
        elif op == "add":
            i, j, t = int(p[1]), int(p[2]), int(p[3])
            bills[t] = bills[i] + bills[j]
            print(bills[t])
        elif op == "show":
            print(bills[int(p[1])])
        elif op == "same":
            print("yes" if bills[int(p[1])] == bills[int(p[2])] else "no")
        else:
            try:
                bills[int(p[1])] + int(p[2])
                print("added")
            except TypeError:
                print("cannot")


main()
