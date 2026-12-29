import json


def words_of(part):
    out = []
    for w in part["text"].split():
        while w and w[0] in ".,;:()":
            w = w[1:]
        while w and w[-1] in ".,;:()":
            w = w[:-1]
        if w:
            out.append("*" if w.lower() == part["model"].lower() else w.lower())
    return out


def runs_of(words):
    runs = []
    for k in range(max(1, len(words) - 2)):
        if words[k:k + 3] not in runs:
            runs.append(words[k:k + 3])
    return runs


def same(a, b, share):
    a, b = words_of(a), words_of(b)
    if [w for w in a if any("0" <= c <= "9" for c in w)] != [w for w in b if any("0" <= c <= "9" for c in w)]:
        return False
    x, y = runs_of(a), runs_of(b)
    both = sum(r in y for r in x)
    return both * 100 >= share * (len(x) + len(y) - both)


for _ in range(int(input())):
    case = json.loads(input())
    parts = case["parts"]
    home = {}
    for k, part in enumerate(parts):
        home[k] = next((j for j in range(k) if home[j] == j and same(parts[j], part, case["share"])), k)
    out = []
    for k, part in enumerate(parts):
        if home[k] == k:
            group = [p for j, p in enumerate(parts) if home[j] == k]
            models = [p["model"] for p in group]
            out.append({"id": part["id"], "also": [p["id"] for p in group[1:]], "models": [m for j, m in enumerate(models) if m not in models[:j]]})
    print(json.dumps(out, sort_keys=True))
