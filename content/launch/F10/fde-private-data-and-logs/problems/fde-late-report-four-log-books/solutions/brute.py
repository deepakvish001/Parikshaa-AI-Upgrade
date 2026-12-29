import json

GOOD = set("abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789-")

for _ in range(int(input())):
    case = json.loads(input())
    request, answers = case["request"], case["answers"]
    small = {k.lower(): v for k, v in request["headers"].items()}
    given = small.get("x-request-id", "")
    fine = 8 <= len(given) <= 36 and set(given) <= GOOD
    rid = given if fine else case["fresh"][0]
    statuses = [answers.get(s, 200) for s in request["needs"]]
    bad = [i for i, s in enumerate(statuses) if s != 200]
    count = bad[0] + 1 if bad else len(statuses)
    done = list(zip(request["needs"][:count], statuses[:count]))
    last = 502 if bad else 200
    log = [{"id": rid, "event": "in", "path": request["path"]}]
    log += [{"id": rid, "event": "call", "to": s, "status": st} for s, st in done]
    log += [{"id": rid, "event": "out", "status": last}]
    print(json.dumps({
        "reply": {"status": last, "headers": {"X-Request-Id": rid}},
        "calls": [[s, rid] for s, _ in done], "log": log, "made": 0 if fine else 1,
    }, sort_keys=True))
