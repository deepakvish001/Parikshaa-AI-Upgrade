import json


def one_field(first, days, field):
    """For each night: (value on the screen, is it a conflict)."""
    history, screen, out = [first], first, []
    for day in days:
        screen = day["edits"].get(field, screen)
        history = history + [day["sent"][field]]
        before, now = history[-2], history[-1]
        if screen == before:
            screen = now
            out.append((screen, False))
        else:
            out.append((screen, len({before, now, screen}) == 3))
    return out


for _ in range(int(input())):
    c = json.loads(input())
    each = {f: one_field(v, c["days"], f) for f, v in c["start"].items()}
    answer = []
    for i in range(len(c["days"])):
        answer.append({"conflicts": sorted(f for f in each if each[f][i][1]), "shown": {f: each[f][i][0] for f in each}})
    print(json.dumps(answer, sort_keys=True))
