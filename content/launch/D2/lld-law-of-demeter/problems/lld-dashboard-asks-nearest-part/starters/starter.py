class Part:
    def open_tasks(self):
        raise NotImplementedError

    def hours_left(self):
        raise NotImplementedError

    def last_day(self):
        raise NotImplementedError


class Task(Part):
    def __init__(self, hours, day):
        self.hours, self.day = hours, day

    def work(self, hours):
        self.hours = max(0, self.hours - hours)

    def open_tasks(self):
        return 0  # TODO

    def hours_left(self):
        return 0

    def last_day(self):
        return 0


class Member(Part):
    def __init__(self):
        self.tasks = []

    def add(self, part):
        self.tasks.append(part)

    def open_tasks(self):
        return 0

    def hours_left(self):
        return 0

    def last_day(self):
        return 0


class Team(Part):
    def __init__(self):
        self.members = []

    def add(self, part):
        self.members.append(part)

    def open_tasks(self):
        return 0

    def hours_left(self):
        return 0

    def last_day(self):
        return 0


class Project(Part):
    def __init__(self, reserve):
        self.reserve = reserve
        self.teams = []

    def add(self, part):
        self.teams.append(part)

    def open_tasks(self):
        return 0

    def hours_left(self):
        return 0

    def last_day(self):
        return 0


class Dashboard:
    def __init__(self):
        self._projects = {}

    def watch(self, name, part):
        if name in self._projects:
            return False
        self._projects[name] = part
        return True

    def _numbers(self, project):
        count = hours = day = 0
        if isinstance(project, Project):
            for team in project.teams:
                if isinstance(team, Team):
                    for member in team.members:
                        if isinstance(member, Member):
                            for task in member.tasks:
                                if task.hours > 0:
                                    count += 1
                                    hours += task.hours
                                    day = max(day, task.day)
        return count, hours + (project.reserve if count else 0), day

    def line(self, name):
        if name not in self._projects:
            return "unknown"
        count, hours, day = self._numbers(self._projects[name])
        return f"{name} {count} open {hours} h day {day}" if count else f"{name} done"

    def busiest(self):
        best, most = "-", 0
        for name, project in self._projects.items():
            hours = self._numbers(project)[1]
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
