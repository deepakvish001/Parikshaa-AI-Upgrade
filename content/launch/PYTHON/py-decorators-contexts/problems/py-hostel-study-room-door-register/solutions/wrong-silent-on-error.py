import sys


# Write the class RoomVisit(room, log) here. ~ class RoomVisit: ~     def __init__(self, room, log): ~         self.room = room ~     def __enter__(self): ~         return self ~     def __exit__(self, kind, value, trace): ~         return False
class RoomVisit:
    def __init__(self, room, log):
        self.room = room
        self.log = log

    def __enter__(self):
        self.log.append(f"enter {self.room}")
        return self

    def __exit__(self, kind, value, trace):
        how = "clean" if kind is None else kind.__name__
        if kind is None:
            self.log.append(f"exit {self.room} {how}")
        return False


def visit(rooms, i, kind, log):
    if i == len(rooms):
        log.append("study")
        if kind == "value":
            raise ValueError("power cut")
        if kind == "key":
            raise KeyError("fire drill")
        return
    with RoomVisit(rooms[i], log) as v:
        log.append(f"inside {v.room}")
        visit(rooms, i + 1, kind, log)
        if i + 1 < len(rooms):
            log.append(f"back from {rooms[i + 1]}")


def main():
    rows = sys.stdin.read().split("\n")
    for i in range(1, int(rows[0]) + 1):
        part = rows[i].split()
        log = []
        try:
            visit(part[2:], 0, part[0], log)
        except (ValueError, KeyError) as e:
            log.append(f"caught {type(e).__name__}")
        print("\n".join(log))


main()
