import hashlib
import json


def short(value):
    return hashlib.sha256(json.dumps(value, sort_keys=True).encode()).hexdigest()[:12]


def audit(case):
    lines, slips = case["lines"], case["slips"]
    numbers = [0] + [x["n"] for x in lines]
    seals = [case["start"]] + [x["seal"] for x in lines]
    found = []
    found += [(i, 0, "gap") for i in range(len(lines)) if numbers[i + 1] - numbers[i] != 1]
    found += [(i, 1, "loose") for i in range(len(lines)) if lines[i]["prev"] != seals[i]]
    found += [(i, 2, "seal") for i, x in enumerate(lines) if short([x["prev"], x["n"], x["digest"]]) != x["seal"]]
    found += [(i, 3, "body") for i, x in enumerate(lines) if x["body"] is not None and short(x["body"]) != x["digest"]]
    found += [(i, 4, "empty") for i, x in enumerate(lines) if x["body"] is None and x["n"] not in case["emptied"]]
    findings = [[lines[i]["n"], kind] for i, _, kind in sorted(found)]

    def agrees(slip):
        return any(x["n"] == slip["n"] and x["seal"] == slip["seal"] for x in lines)

    window = None
    for k, slip in enumerate(slips):
        if window is None and not agrees(slip):
            window = [slips[k - 1]["n"] + 1 if k else 1, slip["n"]]
    proven = 0
    for k, slip in enumerate(slips):
        if all(agrees(s) for s in slips[:k + 1]) and not any(n <= slip["n"] for n, _ in findings):
            proven = slip["n"]
    return {"findings": findings, "window": window, "proven": proven}


for _ in range(int(input())):
    print(json.dumps(audit(json.loads(input())), sort_keys=True))
