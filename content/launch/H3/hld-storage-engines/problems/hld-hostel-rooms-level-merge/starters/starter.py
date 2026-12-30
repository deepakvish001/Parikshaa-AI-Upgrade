class RoomLevels:
    def __init__(self, base, grow):
        self.levels = []
        # TODO

    def flush(self, run):
        pass


# ---- The program around your class. ----
def text(run):
    return " ".join(f"{room}={'-' if name is None else name}" for room, name in run) or "empty"


def main():
    q = int(input())
    rooms = RoomLevels(*map(int, input().split()))
    for _ in range(q - 1):
        words = input().split()
        if words[0] == "flush":
            run = []
            for word in words[1:]:
                room, name = word.split("=")
                run.append((int(room), None if name == "-" else name))
            rooms.flush(run)
        levels = list(rooms.levels)
        while levels and not levels[-1]:
            levels.pop()
        if not levels:
            print("empty")
        elif words[0] == "flush":
            print(*[len(run) for run in levels])
        else:
            for number, run in enumerate(levels, 1):
                print(f"{number}: {text(run)}")


main()
