class Job:
    def run(self, now):
        raise NotImplementedError


class Scheduler:
    def __init__(self):
        pass  # TODO

    def add(self, name, priority, start, every, job):
        return False

    def run_after(self, name, other):
        return False

    def cancel(self, name):
        return False

    def run_due(self, now):
        return []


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
