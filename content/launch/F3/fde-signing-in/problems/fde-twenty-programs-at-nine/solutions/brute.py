import json
from heapq import heappop, heappush


def morning(case):
    programs = case["programs"]
    good, held, busy, count = "t0", "t0", False, 0
    waiting, out, second = [], [None] * len(programs), [False] * len(programs)
    events = [(x, 0, k, "") for k, x in enumerate(case["drops"])]
    events += [(p["at"], 2, i, "begin") for i, p in enumerate(programs)]
    events.sort()
    while events:
        now, rank, i, what = heappop(events)
        go = []
        if rank == 0:
            good = None
        elif rank == 1:
            busy = False
            if what:
                held = good = "t%d" % i
                go = waiting
            else:
                for w in waiting:
                    out[w] = [0, now]
            waiting = []
        else:
            word, _, token = what.partition(" ")
            if word == "ok":
                out[i] = [200, now]
            elif word == "no" and second[i]:
                out[i] = [401, now]
            else:
                second[i] = word == "no"
                if not busy and held is not None and held != token:
                    go = [i]
                else:
                    waiting.append(i)
                    if not busy:
                        held, busy = None, True
                        s = case["signins"][min(count, len(case["signins"]) - 1)]
                        count += 1
                        heappush(events, (now + s["takes"], 1, count, "yes" if s["ok"] else ""))
        for g in go:
            heappush(events, (now + programs[g]["takes"], 2, g, "ok" if held == good else "no " + held))
    return {"signins": count, "programs": out}


for _ in range(int(input())):
    print(json.dumps(morning(json.loads(input())), sort_keys=True))
