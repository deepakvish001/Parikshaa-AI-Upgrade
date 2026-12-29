import json


def state(diary, code):
    name, day, seen = None, None, False
    for kind, who, what in diary:
        if who != code:
            continue
        if kind == "joined":
            name, day, seen = what, None, True
        elif seen and day is None:
            day = what
    return seen, name, day


for _ in range(int(input())):
    diary, out = [], []
    for call in json.loads(input())["calls"]:
        what, rest = call[0], call[1:]
        if what == "working":
            codes = {who for _, who, _ in diary}
            out.append(sorted(c for c in codes if state(diary, c)[0] and state(diary, c)[2] is None))
            continue
        seen, name, day = state(diary, rest[0])
        if what == "joined":
            out.append("new" if not seen else "known" if day is None else "back")
            diary.append(call)
        elif what == "left":
            out.append(seen and day is None)
            diary.append(call)
        else:
            out.append(name if what == "name_of" else day)
    print(json.dumps(out, sort_keys=True))
