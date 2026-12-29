import json


def play(case):
    log, rows = [], []  # a row: [who, key, call]
    began, used = {}, {}  # of each call: when, and which try of its group

    def start(now, key, nth):
        n = len(began) + 1
        began[n], used[n] = now, nth
        log.append([now, "start", n, key])
        return n

    for e in case["events"]:
        now = e["at"]
        if "ask" in e:
            who, key = e["who"], e["ask"]
            if any(r[0] == who and r[1] == key for r in rows):
                continue
            newest = max([r[2] for r in rows if r[1] == key], default=0)
            if newest == 0 or now - began[newest] > case["old"]:
                newest = start(now, key, 1)
            rows.append([who, key, newest])
        elif "leave" in e:
            before = {r[2] for r in rows}
            rows = [r for r in rows if r[0] != e["leave"]]
            for n in sorted(before - {r[2] for r in rows}):
                log.append([now, "cancel", n])
        else:
            n = e.get("answer", e.get("fail"))
            mine = [r for r in rows if r[2] == n]
            if not mine:
                continue
            if "fail" in e and used[n] < case["tries"]:
                again = start(now, mine[0][1], used[n] + 1)
                for r in mine:
                    r[2] = again
            else:
                rows = [r for r in rows if r[2] != n]
                for r in mine:
                    log.append([now, "send", r[0], e.get("text")])
    return log


for _ in range(int(input())):
    print(json.dumps(play(json.loads(input()))))
