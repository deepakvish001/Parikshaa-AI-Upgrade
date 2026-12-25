class BerthChart:
    def __init__(self):
        self.booked = set()
        self.order = []

    def book(self, b):
        if b in self.booked:
            return False
        self.booked.add(b)
        self.order.append(b)
        return True

    def cancel(self, b):
        if b not in self.booked:
            return False
        self.booked.remove(b)
        self.order.remove(b)
        return True

    def __len__(self):
        return len(self.booked)

    def __contains__(self, b):
        return b in self.booked

    def __getitem__(self, i):
        return self.order[i]


def main():
    charts = {"A": BerthChart(), "B": BerthChart()}
    for _ in range(int(input())):
        p = input().split()
        op, chart = p[0], charts[p[1]]
        if op == "len":
            print(len(chart))
        elif op == "all":
            line = " ".join(str(b) for b in chart)
            print(line if line else "empty")
        elif op == "get":
            try:
                print(chart[int(p[2])])
            except IndexError:
                print("none")
        elif op == "has":
            print("yes" if int(p[2]) in chart else "no")
        elif op == "book":
            print("yes" if chart.book(int(p[2])) else "no")
        else:
            print("yes" if chart.cancel(int(p[2])) else "no")


main()
