class RoomPlan:
    def __init__(self, per_floor):
        self._per_floor = per_floor

    def _floor(self, room):
        return (room - 1) // self._per_floor

    def label(self, room):
        return f"{self._floor(room)}-{(room - 1) % self._per_floor + 1}"

    def same_floor(self, a, b):
        return self._floor(a) == self._floor(b)


class MessPlan:
    def __init__(self, rate, rebate, least):
        MessPlan._rate, MessPlan._rebate, MessPlan._least = rate, rebate, least

    def bill(self, days, absent):
        less = absent * self._rebate if absent >= self._least else 0
        return days * self._rate - less


class LateFine:
    def __init__(self, per_day, cap):
        self._per_day, self._cap = per_day, cap

    def fine(self, days):
        return min(self._cap, days * self._per_day)


# ---- The program around your classes. ----
def main():
    hostels = {}
    for _ in range(int(input())):
        kind, name, *rest = input().split()
        a = [int(x) for x in rest]
        if kind == "hostel":
            hostels[name] = (RoomPlan(a[0]), MessPlan(a[1], a[2], a[3]), LateFine(a[4], a[5]))
            continue
        rooms, mess, late = hostels[name]
        if kind == "room":
            print(rooms.label(a[0]))
        elif kind == "floor":
            print("yes" if rooms.same_floor(a[0], a[1]) else "no")
        elif kind == "mess":
            print(mess.bill(a[0], a[1]))
        else:
            print(late.fine(a[0]))


main()
