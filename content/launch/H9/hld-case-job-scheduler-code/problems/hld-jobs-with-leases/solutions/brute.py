def history(claims, name):
    return [c for c in claims if c["job"] == name]


def runs_done(claims, name):
    return sum(c["answer"] == "ok" for c in history(claims, name))


def tries_used(claims, name):
    """Claims since the last run that was done."""
    used = 0
    for c in history(claims, name):
        used = 0 if c["answer"] == "ok" else used + 1
    return used


def ready(claims, job, now, lease, pause, tries):
    name, at, every, after = job
    done = runs_done(claims, name)
    if (done and not every) or at + done * every > now:
        return False
    if any(runs_done(claims, other) <= done for other in after):
        return False
    if tries_used(claims, name) >= tries:
        return False
    for c in history(claims, name):
        if c["answer"] is None and now < c["given"] + lease:
            return False
        if c["answer"] == "bad" and now < c["when"] + pause and c["run"] == done:
            return False
    return True


q = int(input())
lease, pause, tries = [int(x) for x in input().split()]
jobs, claims, held = [], [], {}
for _ in range(q - 1):
    w = input().split()
    if w[0] == "job":
        jobs.append((w[1], int(w[2]), int(w[3]), [] if w[4] == "-" else w[4].split(",")))
        continue
    now, who = int(w[1]), w[2]
    if w[0] == "claim":
        held.pop(who, None)
        can = []
        for place, job in enumerate(jobs):
            if ready(claims, job, now, lease, pause, tries):
                can.append((job[1] + runs_done(claims, job[0]) * job[2], place))
        if not can:
            print(who, "none")
            continue
        name = jobs[min(can)[1]][0]
        claims.append({"job": name, "given": now, "run": runs_done(claims, name), "answer": None, "when": None})
        held[who] = len(claims)
        print(who, name, len(claims))
    elif who not in held:
        print(who, "nothing")
    else:
        c = claims[held.pop(who) - 1]
        if now >= c["given"] + lease:
            print(who, "late")
        else:
            c["answer"], c["when"] = w[0], now
            if w[0] == "ok":
                print(who, "done")
            else:
                print(who, "retry" if tries_used(claims, c["job"]) < tries else "stopped")
