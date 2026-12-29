import json


def hours(case):
    times = [c["changed_at"] for c in case["changes"]]
    done, out = 0, []
    for run in case["runs"]:
        known = len([x for x in times if x <= run["now"]])
        first, events = done, list(run["portal"])
        while done < known:
            want = min(case["size"], known - done)
            event = events.pop(0) if events else "ok"
            got = 0 if event == "down" else want if event == "ok" else min(want, event)
            done += got
            if got < want:
                break
        out.append({"stored": times[first:done], "mark": times[done - 1] if done else 0})
    return out


for _ in range(int(input())):
    print(json.dumps(hours(json.loads(input())), sort_keys=True))
