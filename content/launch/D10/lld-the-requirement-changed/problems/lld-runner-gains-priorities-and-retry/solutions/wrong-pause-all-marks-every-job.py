class Job:
    def run(self, attempt):
        raise NotImplementedError


class RetryPlan:
    def wait_after(self, attempt):
        raise NotImplementedError


class FixedRetry(RetryPlan):
    def __init__(self, times, wait):
        self._times, self._wait = times, wait

    def wait_after(self, attempt):
        return self._wait if attempt <= self._times else -1


class DoublingRetry(RetryPlan):
    def __init__(self, times, first):
        self._times, self._first = times, first

    def wait_after(self, attempt):
        return self._first * 2 ** (attempt - 1) if attempt <= self._times else -1


class Task:
    def __init__(self, id, job, priority, plan, ready_at):
        self.id, self.priority = id, priority
        self._job, self._plan = job, plan
        self._ready_at = ready_at
        self._attempts = 0
        self.paused = False
        self.end = None  # "done" or "failed"

    def can_run(self, clock):
        return self.end is None and not self.paused and self._ready_at <= clock

    def run(self, clock):
        self._attempts += 1
        if self._job.run(self._attempts):
            self.end = "done"
            return
        wait = self._plan.wait_after(self._attempts)
        if wait < 0:
            self.end = "failed"
        else:
            self._ready_at = clock + 1 + wait

    def state(self, clock):
        if self.end is not None:
            return self.end
        if self.paused:
            return "paused"
        return "ready" if self.can_run(clock) else "waiting"


class Runner:
    def __init__(self):
        self._clock = 0
        self._stopped = False
        self._tasks = {}  # id -> Task, in the order of submitting

    def submit(self, id, job, priority, plan):
        if id in self._tasks:
            return False
        self._tasks[id] = Task(id, job, priority, plan, self._clock + 1)
        return True

    def _line(self, clock):
        able = [task for task in self._tasks.values() if task.can_run(clock)]
        return sorted(able, key=lambda task: -task.priority)

    def tick(self):
        self._clock += 1
        line = [] if self._stopped else self._line(self._clock)
        if not line:
            return ""
        line[0].run(self._clock)
        return line[0].id

    def state(self, id):
        return self._tasks[id].state(self._clock + 1) if id in self._tasks else "unknown"

    def ready(self):
        return [task.id for task in self._line(self._clock + 1)]

    def _switch(self, id, paused):
        task = self._tasks.get(id)
        if task is None or task.end is not None or task.paused == paused:
            return False
        task.paused = paused
        return True

    def pause(self, id):
        return self._switch(id, True)

    def resume(self, id):
        return self._switch(id, False)

    def pause_all(self):
        changed = not self._stopped
        self._stopped = True
        return changed

    def resume_all(self):
        changed = self._stopped
        self._stopped = False
        if changed:
            for task in self._tasks.values():
                task.paused = False
        return changed


# ---- The program around your classes. ----
class ZigzagRetry(RetryPlan):
    def __init__(self, last):
        self.last = last

    def wait_after(self, attempt):
        return -1 if attempt >= self.last else 1 if attempt % 2 else 3


class Flaky(Job):
    def __init__(self, fails, log):
        self.fails, self.log = fails, log

    def run(self, attempt):
        self.log.append(str(attempt))
        return attempt > self.fails


class Chain(Job):
    def __init__(self, submit_next, log):
        self.submit_next, self.log = submit_next, log

    def run(self, attempt):
        self.log.append(str(attempt))
        self.submit_next()
        return True


def main():
    runner, plans, log = None, {}, []
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "runner":
            runner = Runner()
        elif name == "plan":
            kind = {"fixed": FixedRetry, "doubling": DoublingRetry, "zigzag": ZigzagRetry}[a[1]]
            plans[a[0]] = kind(*map(int, a[2:]))
        elif name == "tick":
            log.clear()
            id = runner.tick()
            print(" ".join([id or "-"] + log))
        elif name == "state":
            print(runner.state(a[0]))
        elif name == "ready":
            print(" ".join(runner.ready()) or "-")
        else:
            if name in ("job", "chain"):
                priority, plan = int(a[1]), plans[a[2]]
                if name == "job":
                    job = Flaky(int(a[3]), log)
                else:
                    job = Chain(lambda r=runner, n=a[3], p=priority, t=plan: r.submit(n, Flaky(0, log), p, t), log)
                done = runner.submit(a[0], job, priority, plan)
            elif name == "pause":
                done = runner.pause(a[0])
            elif name == "resume":
                done = runner.resume(a[0])
            else:
                done = runner.pause_all() if name == "pauseall" else runner.resume_all()
            print("yes" if done else "no")


main()
