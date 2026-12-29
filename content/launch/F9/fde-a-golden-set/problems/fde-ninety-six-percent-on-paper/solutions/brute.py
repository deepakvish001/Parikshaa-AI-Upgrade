import json


def words(text):
    out, now = [], ""
    for ch in text.lower() + " ":
        if ch in " .,?!-/":
            if now and now not in out:
                out.append(now)
            now = ""
        else:
            now += ch
    return out


for _ in range(int(input())):
    c = json.loads(input())
    group = {}
    for later, earlier in c["callbacks"].items():
        a, b = group.setdefault(later, {later}), group.setdefault(earlier, {earlier})
        if a is not b:
            a |= b
            for x in b:
                group[x] = a
    leaks, shown, clean = [], [0, 0], [0, 0]
    for g in c["golden"]:
        found = []
        for e in c["examples"]:
            talk = False
            if g["call"] is not None and e["call"] is not None:
                talk = g["call"] == e["call"] or e["call"] in group.get(g["call"], ())
            a, b = words(g["text"]), words(e["text"])
            common = sum(x == y for x in a for y in b)
            if talk or common * 100 >= c["limit"] * (len(a) + len(b) - common):
                found.append(e["id"])
        shown = [shown[0] + (g["passed"] is True), shown[1] + 1]
        if found:
            leaks.append([g["id"], found[0]])
        else:
            clean = [clean[0] + (g["passed"] is True), clean[1] + 1]
    print(json.dumps({"leaks": leaks, "shown": shown, "clean": clean}, sort_keys=True))
