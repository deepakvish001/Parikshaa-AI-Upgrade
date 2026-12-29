class AttendanceStore:
    def save(self, day, roll):
        raise NotImplementedError

    def has(self, day, roll):
        raise NotImplementedError

    def rolls(self, day):
        raise NotImplementedError


class MemoryStore(AttendanceStore):
    def save(self, day, roll):
        pass  # TODO

    def has(self, day, roll):
        return False

    def rolls(self, day):
        return []


class AttendanceApp:
    def __init__(self, store):
        self._rows = {}  # the app's own database: day -> rolls

    def mark(self, day, roll):
        rolls = self._rows.setdefault(day, [])
        if roll in rolls:
            return False
        rolls.append(roll)
        return True

    def present(self, day):
        return len(self._rows.get(day, []))

    def absent(self, day, size):
        rolls = self._rows.get(day, [])
        return [r for r in range(1, size + 1) if r not in rolls]


# ---- The program around your classes. ----
class BookStore(AttendanceStore):
    def __init__(self):
        self.lines = []

    def save(self, day, roll):
        self.lines.insert(0, (day, roll))

    def has(self, day, roll):
        return (day, roll) in self.lines

    def rolls(self, day):
        return [r for d, r in self.lines if d == day]


def main():
    stores, apps = {}, {}
    for _ in range(int(input())):
        name, app, *a = input().split()
        if name in ("open", "share"):
            if name == "share":
                stores[app] = stores[a[0]]
            else:
                stores[app] = MemoryStore() if a[0] == "memory" else BookStore()
            apps[app] = AttendanceApp(stores[app])
            continue
        a = [int(x) for x in a]
        if name == "put":
            if not stores[app].has(a[0], a[1]):
                stores[app].save(a[0], a[1])
        elif name == "mark":
            print("yes" if apps[app].mark(a[0], a[1]) else "no")
        elif name == "present":
            print(apps[app].present(a[0]))
        else:
            print(" ".join(map(str, apps[app].absent(a[0], a[1]))) or "-")


main()
