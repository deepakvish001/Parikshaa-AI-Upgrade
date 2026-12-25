import sys
from dataclasses import dataclass, field, replace


@dataclass
class Diner:
    name: str
    plan: str = field(default="veg", compare=False)
    orders: list = field(default_factory=list)

    def total(self):
        return sum(self.orders)


def main():
    data = sys.stdin.read().split("\n")
    people = []
    for k in range(1, int(data[0]) + 1):
        w = data[k].split()
        if w[0] == "new":
            people.append(Diner(w[1]))
        elif w[0] == "plan":
            people.append(Diner(w[1], w[2]))
        elif w[0] == "past":
            people.append(Diner(w[1], orders=[int(v) for v in w[3:]]))
        elif w[0] == "add":
            people[int(w[1]) - 1].orders.append(int(w[2]))
        elif w[0] == "copy":
            old = people[int(w[1]) - 1]
            people.append(replace(old, orders=list(old.orders)))
        elif w[0] == "same":
            print("yes" if people[int(w[1]) - 1] == people[int(w[2]) - 1] else "no")
        else:
            p = people[int(w[1]) - 1]
            print(p, p.total())


main()
