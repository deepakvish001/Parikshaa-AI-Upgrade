class Job:
    def run(self, attempt):
        raise NotImplementedError


class RetryPlan:
    def wait_after(self, attempt):
        raise NotImplementedError


class FixedRetry(RetryPlan):
    def __init__(self, times, wait):
        pass  # TODO: new

    def wait_after(self, attempt):
        return -1


class DoublingRetry(RetryPlan):
    def __init__(self, times, first):
        pass  # new

    def wait_after(self, attempt):
        return -1


class Runner:
    """Today: jobs run in the order they came, and each has one attempt."""

    def __init__(self):
        self.queue = []
        self.states = {}

    def submit(self, id, job, priority, plan):
        if id in self.states:
            return False
        self.states[id] = "ready"
        self.queue.append((id, job))  # new: priority and plan are not used yet
        return True

    def tick(self):
        if not self.queue:
            return ""
        id, job = self.queue.pop(0)
        if job.run(1):
            self.states[id] = "done"
        else:
            self.states[id] = "failed"
        return id

    def state(self, id):
        if id not in self.states:
            return "unknown"
        return self.states[id]

    def ready(self):
        return [id for id, job in self.queue]

    def pause(self, id):
        return False  # new

    def resume(self, id):
        return False  # new

    def pause_all(self):
        return False  # new

    def resume_all(self):
        return False  # new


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
