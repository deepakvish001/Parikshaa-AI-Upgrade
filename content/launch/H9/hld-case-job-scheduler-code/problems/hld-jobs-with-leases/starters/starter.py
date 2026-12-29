class Scheduler:
    def __init__(self, jobs, lease, pause, tries):
        # TODO: the settings and a record for each job
        pass

    def claim(self, now):
        return None

    def finish(self, now, number, ok):
        return "late"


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
