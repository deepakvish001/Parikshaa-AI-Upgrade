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


class BoundedQueue(JobQueue):
    def __init__(self, limit):
        self._limit = limit
        self._jobs = PlainQueue()

    def offer(self, job):
        if self.size() == self._limit:
            self._jobs.take()
        return self._jobs.offer(job)

    def take(self):
        return self._jobs.take()

    def size(self):
        return self._jobs.size()


class NoRepeatQueue(JobQueue):
    def __init__(self):
        self._waiting = set()
        self._jobs = PlainQueue()

    def offer(self, job):
        if job in self._waiting:
            return False
        self._waiting.add(job)
        return self._jobs.offer(job)

    def take(self):
        job = self._jobs.take()
        self._waiting.discard(job)
        return job

    def size(self):
        return self._jobs.size()


class QueueCheck:
    def first_broken(self, queue, jobs):
        accepted = []
        for job in jobs:
            if queue.offer(job):
                accepted.append(job)
            if queue.size() != len(accepted):
                return "size"
        for job in accepted:
            if queue.take() != job:
                return "order"
        if queue.take() != "" or queue.size() != 0:
            return "empty"
        return "ok"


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
