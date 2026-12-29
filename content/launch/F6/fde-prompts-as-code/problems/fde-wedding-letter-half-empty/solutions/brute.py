import json

LETTERS = "abcdefghijklmnopqrstuvwxyz_"


def letter(template, values):
    out, missing, i = "", [], 0
    while i < len(template):
        j = i + 1
        if template[i] == "{":
            while j < len(template) and template[j] in LETTERS:
                j += 1
        if template[i] == "{" and j > i + 1 and j < len(template) and template[j] == "}":
            name = template[i + 1:j]
            value = values[name] if name in values else None
            if value is None or str(value).strip() == "":
                if missing.count(name) == 0:
                    missing.append(name)
            else:
                out += str(value)
            i = j + 1
        else:
            out += template[i]
            i += 1
    return {"text": None if missing else out, "missing": missing}


for _ in range(int(input())):
    case = json.loads(input())
    print(json.dumps(letter(case["template"], case["values"]), sort_keys=True))
