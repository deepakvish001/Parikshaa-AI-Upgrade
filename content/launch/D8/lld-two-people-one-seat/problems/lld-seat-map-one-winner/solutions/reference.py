class SeatMap:
    def __init__(self, seats, desk):
        self._owners = {s: "" for s in seats}
        self._desk = desk

    def book(self, seat, person):
        if self._owners.get(seat, "?") != "" or not self._desk.allows(person):
            return False
        self._owners[seat] = person
        return True

    def cancel(self, seat, person):
        if self._owners.get(seat, "") != person:
            return False
        self._owners[seat] = ""
        return True

    def owner(self, seat):
        return self._owners.get(seat, "")

    def free_seats(self):
        return [s for s, p in self._owners.items() if p == ""]


class FrontDesk:
    def __init__(self):
        self.blocked = set()
        self.asked = 0

    def allows(self, person):
        if not person.startswith("guest"):
            self.asked += 1
        return person not in self.blocked


def show(person):
    return "guest" if person.startswith("guest") else person or "-"


def main():
    desk, halls, last, rushes = FrontDesk(), {}, "nobody", 0
    for _ in range(int(input())):
        name, *a = input().split()
        a = [last if x == "last" else x for x in a]
        if name == "hall":
            halls[a[0]] = SeatMap(a[1:], desk)
        elif name == "book":
            print("yes" if halls[a[0]].book(a[1], a[2]) else "no")
        elif name == "cancel":
            print("yes" if halls[a[0]].cancel(a[1], a[2]) else "no")
        elif name == "owner":
            print(show(halls[a[0]].owner(a[1])))
        elif name == "free":
            print(" ".join(halls[a[0]].free_seats()) or "-")
        elif name == "block":
            desk.blocked.add(a[0])
        elif name == "asked":
            print(desk.asked)
        else:
            rushes += 1
            won = 0
            for i in range(int(a[2])):
                if halls[a[0]].book(a[1], f"guest-{rushes}-{i}"):
                    won += 1
                    last = f"guest-{rushes}-{i}"
            print("won", won, "owner", show(halls[a[0]].owner(a[1])))


main()
