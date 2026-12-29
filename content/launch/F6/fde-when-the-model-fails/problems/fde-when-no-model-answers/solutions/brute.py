import json


def fill(say, have):
    out, i = [], 0
    while i < len(say):
        if say[i] == "{":
            end = say.index("}", i)
            name = say[i + 1:end]
            if name not in have:
                return None
            out.append(str(have[name]))
            i = end + 1
        else:
            out.append(say[i])
            i += 1
    return "".join(out)


def holds(want, field, have):
    if want is None:
        return field not in have
    if field not in have:
        return False
    options = want if isinstance(want, list) else [want]
    return have[field] in options


for _ in range(int(input())):
    case = json.loads(input())
    answers = []
    for bag in case["bags"]:
        have = {k: v for k, v in bag.items() if v is not None}
        fits = []
        for rule in case["rules"]:
            text = fill(rule["say"], have)
            if text is not None and all(holds(w, f, have) for f, w in rule["when"].items()):
                fits.append({"rule": rule["name"], "text": text})
        answers.append(fits[0])
    print(json.dumps(answers, sort_keys=True))
