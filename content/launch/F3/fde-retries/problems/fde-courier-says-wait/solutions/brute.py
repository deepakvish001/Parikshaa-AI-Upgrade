import json


def evening(case):
    replies = case["replies"]
    clock, waits, k = 0, [], 0
    while True:
        r = replies[k] if k < len(replies) else replies[-1]
        clock += r["takes"]
        if r["status"] not in (0, 429, 500, 502, 503, 504):
            break
        wait = r.get("retry_after")
        if wait is None:
            wait = case["base"]
            for _ in range(k):
                wait = min(case["cap"], wait * 2)
        if clock + wait > case["budget"]:
            break
        clock += wait
        waits.append(wait)
        k += 1
    return {"status": r["status"], "tries": k + 1, "waits": waits}


for _ in range(int(input())):
    print(json.dumps(evening(json.loads(input())), sort_keys=True))
