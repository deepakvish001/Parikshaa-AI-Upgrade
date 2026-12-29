from collections import deque


class JobQueue:
    def offer(self, job):
        raise NotImplementedError

    def take(self):
        raise NotImplementedError

    def size(self):
        raise NotImplementedError


class PlainQueue(JobQueue):
    def __init__(self):
        self._jobs = deque()

    def offer(self, job):
        self._jobs.append(job)
        return True

    def take(self):
        return self._jobs.popleft() if self._jobs else ""

    def size(self):
        return len(self._jobs)


class BoundedQueue(PlainQueue):
    def __init__(self, limit):
        super().__init__()
        self._limit = limit

    def offer(self, job):
        if self.size() < self._limit:
            super().offer(job)
        return True


class NoRepeatQueue(PlainQueue):
    def __init__(self):
        super().__init__()
        self._seen = set()

    def offer(self, job):
        if job not in self._seen:
            self._seen.add(job)
            super().offer(job)
        return True


class QueueCheck:
    def first_broken(self, queue, jobs):
        return "ok"  # TODO


# ---- The program around your classes. ----
class OddQueue(JobQueue):
    def __init__(self, kind, limit):
        self.kind, self.limit = kind, limit
        self.jobs, self.ghosts = [], 0

    def offer(self, job):
        full = len(self.jobs) >= self.limit
        if full and self.kind in ("silent", "liar"):
            self.ghosts += self.kind == "liar"
            return True
        self.jobs.append(job)
        return not (full and self.kind == "keeper")

    def take(self):
        if not self.jobs:
            self.ghosts = max(0, self.ghosts - 1)
            return ""
        if self.kind == "sticky" and len(self.jobs) == 1:
            return self.jobs[0]
        return self.jobs.pop(-1 if self.kind == "stack" else 0)

    def size(self):
        return len(self.jobs) + self.ghosts


def make(kind, limit):
    if kind == "plain":
        return PlainQueue()
    if kind == "bounded":
        return BoundedQueue(limit)
    return NoRepeatQueue() if kind == "norepeat" else OddQueue(kind, limit)


def main():
    queue = PlainQueue()
    for _ in range(int(input())):
        what, *a = input().split()
        if what == "new":
            queue = make(a[0], int(a[1]))
        elif what == "offer":
            print("in" if queue.offer(a[0]) else "refused")
        elif what == "take":
            print(queue.take() or "-")
        elif what == "size":
            print(queue.size())
        else:
            print(QueueCheck().first_broken(make(a[0], int(a[1])), a[2:]))


main()
