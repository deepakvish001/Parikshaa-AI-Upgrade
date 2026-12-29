import json


def afternoon(case):
    calls, failed_when, state = {}, {}, {}
    coins, log, last, n, now, given = case["full"], [], [], 0, 0, []
    while True:
        good = [c for c in last if state[c] == "answered"]
        coins = min(case["full"], coins + len(good))
        for place, c in enumerate(last):
            if state[c] == "failed" and calls[c] >= case["tries"]:
                state[c] = "given up"
                given.append(c)
            elif state[c] == "failed":
                state[c] = "waits"
                failed_when[c] = (now, place)
        come = case["new"][now] if now < len(case["new"]) else 0
        out = list(range(n + 1, n + come + 1))
        n += come
        line = sorted((c for c in state if state[c] == "waits"), key=lambda c: failed_when[c])
        paid = min(len(line), coins // case["price"])
        coins -= paid * case["price"]
        out += line[:paid]
        if not out:
            out = line[:1]
        if now >= len(case["new"]) and not out:
            break
        well = len(out) <= case["room"] and not any(a <= now <= b for a, b in case["down"])
        for c in out:
            calls[c] = calls.get(c, 0) + 1
            state[c] = "answered" if well else "failed"
        log.append(len(out))
        last = out
        now += 1
    return {"calls": log, "answered": sum(1 for s in state.values() if s == "answered"), "given_up": given}


for _ in range(int(input())):
    print(json.dumps(afternoon(json.loads(input())), sort_keys=True))
