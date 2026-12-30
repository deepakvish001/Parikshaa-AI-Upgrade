class RoomLevels:
    def __init__(self, base, grow):
        self.base, self.grow = base, grow
        self.levels = []

    def flush(self, run):
        coming, at = run, 0
        while True:
            if at == len(self.levels):
                self.levels.append([])
            self.levels[at] = self.merge(coming, self.levels[at], self.levels[at + 1:])
            if len(self.levels[at]) <= self.base * self.grow ** at:
                return
            coming, self.levels[at] = self.levels[at], []
            at += 1

    def merge(self, newer, older, below):
        """One sorted run; a mark stays only while a level below may hold its room."""
        ends = [(run[0][0], run[-1][0]) for run in below if run]
        out, i, j = [], 0, 0
        while i < len(newer) or j < len(older):
            if j == len(older) or (i < len(newer) and newer[i][0] <= older[j][0]):
                entry = newer[i]
                if j < len(older) and older[j][0] == entry[0]:
                    entry = older[j]
                    j += 1
                i += 1
            else:
                entry = older[j]
                j += 1
            room, name = entry
            if name is not None or any(first <= room <= last for first, last in ends):
                out.append(entry)
        return out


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
