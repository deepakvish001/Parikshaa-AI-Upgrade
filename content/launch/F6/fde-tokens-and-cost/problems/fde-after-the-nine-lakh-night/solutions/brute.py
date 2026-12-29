import json


def replay(case):
    past, allowed, told = [], [], []

    def total(day):
        return sum(amount for d, amount in past if d == day)

    def once(kind, day):
        if not any(m[0] == kind and m[1] == day for m in told):
            told.append([kind, day, total(day)])

    for kind, day, amount in case["events"]:
        if kind == "cost":
            past.append((day, amount))
            if total(day) >= case["soft"]:
                once("warn", day)
        else:
            fits = case["hard"] - total(day) >= amount
            allowed.append(fits)
            if not fits:
                once("stop", day)
    return {"allowed": allowed, "told": told}


for _ in range(int(input())):
    print(json.dumps(replay(json.loads(input())), sort_keys=True))
