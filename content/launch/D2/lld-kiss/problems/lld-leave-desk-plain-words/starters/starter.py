class LeaveDesk:
    def __init__(self, balance):
        self.b = balance

    def ask(self, kind, days, notice):
        k = "cse".index(kind[0]) << 2
        m = (days > self.b) | (notice < (0x702 >> k & 15)) << 1 | (days > 3) << 2
        self.b -= days & -(not m)
        return "no" if m & 3 else ("approved", "manager")[m >> 2]

    def settle(self, agreed):
        return "none"  # TODO

    def left(self):
        return 0


# ---- The program around your classes. ----
def main():
    desks = {}
    for _ in range(int(input())):
        command, name, *a = input().split()
        if command == "person":
            desks[name] = LeaveDesk(int(a[0]))
        elif command == "ask":
            print(desks[name].ask(a[0], int(a[1]), int(a[2])))
        elif command == "settle":
            print(desks[name].settle(a[0] == "yes"))
        else:
            print(desks[name].left())


main()
