class Job:
    def run(self, now):
        raise NotImplementedError


class Task:
    def __init__(self, name, priority, start, every, job, order):
        self.name, self.priority, self.due = name, priority, start
        self.every, self.job, self.order = every, job, order
        self.waits_for = set()
        self.went_well = self.finished = False

    def can_run(self, now):
        return not self.finished and self.due <= now and all(t.went_well for t in self.waits_for)

    def rank(self):
        return -self.priority, self.due, self.order

    def run(self, now):
        if self.job.run(now):
            self.went_well = True
        if self.every == 0:
            self.finished = True
        else:
            self.due = now + self.every

    def reaches(self, goal):
        seen, todo = {self}, [self]
        while todo:
            fresh = todo.pop().waits_for - seen
            seen |= fresh
            todo.extend(fresh)
        return goal in seen


class Scheduler:
    def __init__(self):
        self._tasks = {}
        self._added = 0

    def add(self, name, priority, start, every, job):
        if name in self._tasks:
            return False
        self._added += 1
        self._tasks[name] = Task(name, priority, start, every, job, self._added)
        return True

    def run_after(self, name, other):
        task, first = self._tasks.get(name), self._tasks.get(other)
        if task is None or first is None or first is task or task in first.waits_for:
            return False
        task.waits_for.add(first)
        return True

    def cancel(self, name):
        gone = self._tasks.pop(name, None)
        for task in self._tasks.values():
            task.waits_for.discard(gone)
        return gone is not None

    def run_due(self, now):
        ran = []
        while True:
            ready = [t for t in self._tasks.values() if t.can_run(now)]
            if not ready:
                return ran
            task = min(ready, key=Task.rank)
            task.run(now)
            ran.append(task.name)


# ---- The program around your class. ----
class NotingJob(Job):
    def __init__(self, name, kind, scheduler, log):
        self.name, self.kind, self.scheduler, self.log = name, kind, scheduler, log
        self.count = 0

    def run(self, now):
        self.log.setdefault(self.name, []).append(now)
        self.count += 1
        if self.kind == "adds":
            extra = self.name + "-x"
            self.scheduler.add(extra, 5, now, 0, NotingJob(extra, "ok", self.scheduler, self.log))
        return self.kind != "bad" and (self.kind != "second" or self.count > 1)


def main():
    scheduler, log = Scheduler(), {}
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "new":
            scheduler, log = Scheduler(), {}
        elif name == "run":
            print(*scheduler.run_due(int(a[0])) or "-")
        elif name == "runs":
            print(*log.get(a[0], "-"))
        else:
            if name == "add":
                job = NotingJob(a[0], a[4], scheduler, log)
                ok = scheduler.add(a[0], int(a[1]), int(a[2]), int(a[3]), job)
            else:
                ok = scheduler.run_after(a[0], a[1]) if name == "after" else scheduler.cancel(a[0])
            print("yes" if ok else "no")


main()
