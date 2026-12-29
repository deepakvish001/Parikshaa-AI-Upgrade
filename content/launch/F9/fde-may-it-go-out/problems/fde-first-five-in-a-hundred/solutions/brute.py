import json


def story(case):
    steps, diary = case["steps"], []
    at = 0
    for i, day in enumerate(case["days"]):
        share = steps[at] if at is not None else 0
        seen = day["came"] * share // 100
        diary.append((at, seen, seen * day["bad"] // 1000, share))
        if at is None:
            continue
        mine = [d for d in diary if d[0] == at]
        seen = sum(d[1] for d in mine)
        moved = sum(d[2] for d in mine)
        tomorrow = (case["first_day"] + i + 1) % 7
        if seen >= case["need"]:
            if 100 * moved > case["limit"] * seen:
                at = None
            elif at + 1 < len(steps) and tomorrow not in (5, 6):
                at += 1
    return {"shares": [d[3] for d in diary], "next": 0 if at is None else steps[at]}


for _ in range(int(input())):
    print(json.dumps(story(json.loads(input())), sort_keys=True))
