class HostelUtils:
    ROOMS_PER_FLOOR = 10
    MESS_RATE = 90
    MESS_REBATE = 40
    LEAST_ABSENT = 5
    FINE_PER_DAY = 2
    FINE_CAP = 100

    @staticmethod
    def room_label(room):
        floor = (room - 1) // HostelUtils.ROOMS_PER_FLOOR
        return f"{floor}-{(room - 1) % HostelUtils.ROOMS_PER_FLOOR + 1}"

    @staticmethod
    def same_floor(a, b):
        return (a - 1) // HostelUtils.ROOMS_PER_FLOOR == (b - 1) // HostelUtils.ROOMS_PER_FLOOR

    @staticmethod
    def mess_bill(days, absent):
        less = absent * HostelUtils.MESS_REBATE if absent >= HostelUtils.LEAST_ABSENT else 0
        return days * HostelUtils.MESS_RATE - less

    @staticmethod
    def late_fine(days):
        return min(HostelUtils.FINE_CAP, days * HostelUtils.FINE_PER_DAY)
# TODO: move each function to the class it belongs to, with that hostel's own numbers
class RoomPlan:
    def __init__(self, per_floor):
        pass

    def label(self, room):
        return HostelUtils.room_label(room)

    def same_floor(self, a, b):
        return HostelUtils.same_floor(a, b)


class MessPlan:
    def __init__(self, rate, rebate, least):
        pass

    def bill(self, days, absent):
        return HostelUtils.mess_bill(days, absent)


class LateFine:
    def __init__(self, per_day, cap):
        pass

    def fine(self, days):
        return HostelUtils.late_fine(days)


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
