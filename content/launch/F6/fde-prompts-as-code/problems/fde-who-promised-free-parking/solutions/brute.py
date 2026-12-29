import json


def texts_until(diary, name):
    seen = []
    for d in diary:
        if d[0] == "save" and d[1] == name and d[2] not in seen:
            seen.append(d[2])
    return seen


def live_until(diary, name):
    for d in reversed(diary):
        if d[0] == "go_live" and d[1] == name:
            return d[2]
    return None


def made_by(diary, answer_id):
    for i in range(len(diary) - 1, -1, -1):
        if diary[i][0] == "use" and diary[i][1] == answer_id:
            v = live_until(diary[:i], diary[i][2])
            if v is not None:
                return {"name": diary[i][2], "version": v}
    return None


for _ in range(int(input())):
    steps, out = json.loads(input()), []
    for i, s in enumerate(steps):
        before = steps[:i]
        if s[0] == "save":
            out.append(texts_until(steps[:i + 1], s[1]).index(s[2]) + 1)
        elif s[0] == "use":
            v = live_until(before, s[2])
            out.append(None if v is None else texts_until(before, s[2])[v - 1])
        elif s[0] == "source":
            out.append(made_by(before, s[1]))
        elif s[0] == "answers":
            ids = sorted({d[1] for d in before if d[0] == "use"})
            out.append([a for a in ids if made_by(before, a) == {"name": s[1], "version": s[2]}])
    print(json.dumps(out, sort_keys=True))
