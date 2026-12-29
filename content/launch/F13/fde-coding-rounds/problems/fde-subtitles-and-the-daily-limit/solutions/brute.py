import json


def possible(limits, some):
    for a in range(len(limits)):
        for b in range(a, len(limits)):
            if sum(f["lines"] for f in some if a <= f["ready"] and f["due"] <= b) > sum(limits[a:b + 1]):
                return False
    return True


for _ in range(int(input())):
    c = json.loads(input())
    taken, refused = [], []
    for f in c["films"]:
        if possible(c["limits"], taken + [f]):
            taken.append(f)
        else:
            refused.append(f["name"])
    left = {f["name"]: f["lines"] for f in taken}
    days = []
    for d, room in enumerate(c["limits"]):
        today = {}
        while room:
            waiting = [f for f in taken if f["ready"] <= d and left[f["name"]]]
            if not waiting:
                break
            f = min(waiting, key=lambda f: f["due"])
            n = min(room, left[f["name"]])
            today[f["name"]] = n
            left[f["name"]] -= n
            room -= n
        days.append(today)
    print(json.dumps({"refused": refused, "days": days}, sort_keys=True))
