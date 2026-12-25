import sys


stub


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
