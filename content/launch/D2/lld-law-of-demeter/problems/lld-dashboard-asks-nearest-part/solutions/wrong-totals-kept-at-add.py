class Part:
    def open_tasks(self):
        raise NotImplementedError

    def hours_left(self):
        raise NotImplementedError

    def last_day(self):
        raise NotImplementedError


class Task(Part):
    def __init__(self, hours, day):
        self._hours, self._day = hours, day

    def work(self, hours):
        self._hours = max(0, self._hours - hours)

    def open_tasks(self):
        return 1 if self._hours > 0 else 0

    def hours_left(self):
        return self._hours

    def last_day(self):
        return self._day if self._hours > 0 else 0


class Group(Part):
    def __init__(self):
        self._parts = []
        self._hours = 0

    def add(self, part):
        self._parts.append(part)
        self._hours += part.hours_left()

    def open_tasks(self):
        return sum(p.open_tasks() for p in self._parts)

    def hours_left(self):
        return self._hours

    def last_day(self):
        return max((p.last_day() for p in self._parts), default=0)


class Member(Group):
    pass


class Team(Group):
    pass


class Project(Group):
    def __init__(self, reserve):
        super().__init__()
        self._reserve = reserve

    def hours_left(self):
        return super().hours_left() + self._reserve if self.open_tasks() else 0


class Dashboard:
    def __init__(self):
        self._watched = {}

    def watch(self, name, part):
        if name in self._watched:
            return False
        self._watched[name] = part
        return True

    def line(self, name):
        part = self._watched.get(name)
        if part is None:
            return "unknown"
        count = part.open_tasks()
        if count == 0:
            return f"{name} done"
        return f"{name} {count} open {part.hours_left()} h day {part.last_day()}"

    def busiest(self):
        best, most = "-", 0
        for name, part in self._watched.items():
            hours = part.hours_left()
            if hours > most:
                best, most = name, hours
        return best


# ---- The program around your classes. ----
class Vendor(Part):
    def __init__(self, count, hours, day):
        self.answers = (count, hours, day)

    def deliver(self):
        self.answers = (0, 0, 0)

    def open_tasks(self):
        return self.answers[0]

    def hours_left(self):
        return self.answers[1]

    def last_day(self):
        return self.answers[2]


def main():
    board, parts, tasks = Dashboard(), {}, {}
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "member":
            parts[a[0]] = Member()
        elif name == "team":
            parts[a[0]] = Team()
        elif name == "project":
            parts[a[0]] = Project(int(a[1]))
        elif name == "vendor":
            parts[a[0]] = Vendor(int(a[1]), int(a[2]), int(a[3]))
        elif name == "deliver":
            parts[a[0]].deliver()
        elif name == "task":
            tasks[a[0]] = Task(int(a[2]), int(a[3]))
            parts[a[1]].add(tasks[a[0]])
        elif name == "work":
            tasks[a[0]].work(int(a[1]))
        elif name == "add":
            parts[a[0]].add(parts[a[1]])
        elif name == "watch":
            print("yes" if board.watch(a[0], parts[a[0]]) else "no")
        else:
            print(board.line(a[0]) if name == "line" else board.busiest())


main()
