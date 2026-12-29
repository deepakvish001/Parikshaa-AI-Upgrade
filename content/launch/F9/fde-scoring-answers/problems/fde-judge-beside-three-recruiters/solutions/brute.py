import json


def half_up(rows):
    a, b = sum(x == y for x, y in rows), len(rows)
    q, r = divmod(100 * a, b)
    return q + (2 * r >= b)


for _ in range(int(input())):
    case = json.loads(input())
    among, beside, marks = [], [], []
    used = lenient = harsh = 0
    for note in case["notes"]:
        said = list(note["people"].values())
        j = note["judge"]
        if j is None or len(said) < 2:
            continue
        used += 1
        for i in range(len(said)):
            marks.append(said[i])
            beside.append((j, said[i]))
            for k in range(i):
                among.append((said[k], said[i]))
        against = [m for m in said if m != j]
        if len(against) > len(said) - len(against):
            if j == "pass":
                lenient += 1
            else:
                harsh += 1
    out = {"used": used, "lenient": lenient, "harsh": harsh, "people": None, "judge": None, "one_word": None, "verdict": "too few notes"}
    if used:
        word = max(("pass", "fail"), key=marks.count)
        lazy = [(word, m) for m in marks]
        out.update(people=half_up(among), judge=half_up(beside), one_word=half_up(lazy))
        a, b = sum(x == y for x, y in beside), len(beside)
        c, d = sum(x == y for x, y in among), len(among)
        if used >= case["least"]:
            if 100 * a * d < 100 * c * b - case["margin"] * b * d:
                out["verdict"] = "below people"
            elif a <= sum(x == y for x, y in lazy):
                out["verdict"] = "no better than one word"
            else:
                out["verdict"] = "can stand in"
    print(json.dumps(out, sort_keys=True))
