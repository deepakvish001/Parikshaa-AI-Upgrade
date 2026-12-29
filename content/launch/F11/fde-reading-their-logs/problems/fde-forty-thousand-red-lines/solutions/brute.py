import json

LETTERS = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"
DIGITS = "0123456789"


def shape(text):
    out, i = "", 0
    while i < len(text):
        c = text[i]
        if c == '"':
            i = text.index('"', i + 1) + 1
            out += '"*"'
        elif c in DIGITS:
            j = i + 1
            while j < len(text):
                if text[j] in DIGITS:
                    j += 1
                elif text[j] in ".," and j + 1 < len(text) and text[j + 1] in DIGITS:
                    j += 2
                else:
                    break
            named = i > 0 and text[i - 1] in LETTERS
            out += text[i:j] if named else "#"
            i = j
        else:
            out += c
            i += 1
    return out


def summary(case):
    groups = []
    for row in case["lines"]:
        p = shape(row["text"])
        for g in groups:
            if g["pattern"] == p:
                g["count"] += 1
                break
        else:
            groups.append({"pattern": p, "count": 1, "first": row["at"], "example": row["text"]})
    kinds, shown = len(groups), []
    while groups and len(shown) < case["top"]:
        big = max(g["count"] for g in groups)
        k = [g["count"] for g in groups].index(big)
        shown.append(groups.pop(k))
    return {"groups": shown, "kinds": kinds, "rest": sum(g["count"] for g in groups)}


for _ in range(int(input())):
    print(json.dumps(summary(json.loads(input())), sort_keys=True))
