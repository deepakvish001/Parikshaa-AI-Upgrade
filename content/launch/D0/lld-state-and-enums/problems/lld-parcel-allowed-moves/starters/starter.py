from enum import Enum


class Status(Enum):
    BOOKED = 0
    PICKED = 1
    HUB = 2
    OUT = 3
    DELIVERED = 4
    RETURNED = 5
    CANCELLED = 6


class Parcel:
    def __init__(self):
        pass  # TODO

    def status(self):
        return Status.BOOKED

    def move_to(self, status):
        return False

    def moves(self):
        return 0

    def next_statuses(self):
        return []

    def is_closed(self):
        return False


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
