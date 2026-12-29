from enum import Enum


class Status(Enum):
    BOOKED = 0
    PICKED = 1
    HUB = 2
    OUT = 3
    DELIVERED = 4
    RETURNED = 5
    CANCELLED = 6


ALLOWED = {
    Status.BOOKED: [Status.PICKED, Status.CANCELLED],
    Status.PICKED: [Status.HUB],
    Status.HUB: [Status.OUT],
    Status.OUT: [Status.HUB, Status.DELIVERED, Status.RETURNED],
    Status.DELIVERED: [],
    Status.RETURNED: [],
    Status.CANCELLED: [],
}


class Parcel:
    def __init__(self):
        self._status = Status.BOOKED
        self._moves = 0

    def status(self):
        return self._status

    def move_to(self, status):
        if self.is_closed() or status.value <= self._status.value:
            return False
        self._status = status
        self._moves += 1
        return True

    def moves(self):
        return self._moves

    def next_statuses(self):
        return list(ALLOWED[self._status])

    def is_closed(self):
        return not ALLOWED[self._status]


# ---- The program around your class. ----
def main():
    parcels = {}
    for _ in range(int(input())):
        command, name, *rest = input().split()
        if command == "new":
            parcels[name] = Parcel()
            continue
        parcel = parcels[name]
        if command == "move":
            print("yes" if parcel.move_to(Status[rest[0]]) else "no")
        elif command == "status":
            print(parcel.status().name, parcel.moves())
        elif command == "closed":
            print("yes" if parcel.is_closed() else "no")
        else:
            got = parcel.next_statuses()
            print(" ".join(s.name for s in got) or "-")
            got.clear()


main()
