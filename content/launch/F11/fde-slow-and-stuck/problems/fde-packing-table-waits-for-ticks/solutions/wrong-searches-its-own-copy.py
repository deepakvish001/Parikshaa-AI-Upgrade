import json


def by_walking(case):
    guests = [(n.casefold(), w.casefold()) for n, w in case["guests"]]
    free = [True] * len(guests)
    rows = []
    for e in case["events"]:
        if isinstance(e, int):
            free[e] = True
            continue
        want, hit = (e[0].casefold(), e[1].casefold()), None
        for i, g in enumerate(guests):
            if g == want and free[i]:
                hit = i
                free[i] = False
                break
        rows.append(hit)
    return {"rows": rows, "open": [i for i, f in enumerate(free) if f]}


for _ in range(int(input())):
    print(json.dumps(by_walking(json.loads(input())), sort_keys=True))
