class Scheduler:
    def __init__(self, jobs, lease, pause, tries):
        self.lease, self.pause, self.tries = lease, pause, tries
        self.jobs = {}                      # in the order of the list
        for name, at, every, after in jobs:
            self.jobs[name] = {"due": at, "every": every, "after": after, "done": 0,
                               "used": 0, "live": None, "from": 0}
        self.owner = {}                     # claim number -> job name

    def can_start(self, job, now):
        if job["done"] and not job["every"]:
            return False
        if job["due"] > now or job["from"] > now or job["used"] >= self.tries:
            return False
        return all(self.jobs[other]["done"] > job["done"] for other in job["after"])

    def claim(self, now):
        best = None
        for name, job in self.jobs.items():
            if self.can_start(job, now) and (best is None or job["due"] < self.jobs[best]["due"]):
                best = name
        if best is None:
            return None
        number = len(self.owner) + 1
        self.owner[number] = best
        job = self.jobs[best]
        job["used"] += 1
        job["live"], job["from"] = number, now + self.lease
        return best, number

    def finish(self, now, number, ok):
        job = self.jobs[self.owner[number]]
        if job["live"] != number or now >= job["from"]:
            return "late"
        job["live"] = None
        if ok:
            job["done"] += 1
            job["due"] = now + job["every"]
            job["used"] = job["from"] = 0
            return "done"
        job["from"] = now + self.pause
        return "retry" if job["used"] < self.tries else "stopped"


# ---- The program around your class. ----
def main():
    q = int(input())
    lease, pause, tries = [int(x) for x in input().split()]
    jobs, scheduler, held = [], None, {}
    for _ in range(q - 1):
        word, *rest = input().split()
        if word == "job":
            after = [] if rest[3] == "-" else rest[3].split(",")
            jobs.append((rest[0], int(rest[1]), int(rest[2]), after))
            continue
        if scheduler is None:
            scheduler = Scheduler(jobs, lease, pause, tries)
        now, worker = int(rest[0]), rest[1]
        if word == "claim":
            held.pop(worker, None)
            got = scheduler.claim(now)
            if got is None:
                print(worker, "none")
            else:
                held[worker] = got[1]
                print(worker, got[0], got[1])
        elif worker not in held:
            print(worker, "nothing")
        else:
            print(worker, scheduler.finish(now, held.pop(worker), word == "ok"))


main()
