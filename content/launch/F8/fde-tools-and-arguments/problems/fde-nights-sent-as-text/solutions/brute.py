import json


def whole(text):
    body = text[1:] if text[:1] == "-" else text
    return body != "" and all(ch in "0123456789" for ch in body)


def mend(kind, value):
    """(is it possible, the value, was it changed)"""
    shown = json.dumps(value)
    quoted = shown[0] == '"'
    number = shown[0] in "-0123456789"
    if kind == "integer":
        if number and "." not in shown and "e" not in shown:
            return True, value, False
        if number and value % 1 == 0:
            return True, round(value), True
        if quoted and whole(value.strip()):
            total = 0
            for ch in value.strip().lstrip("-"):
                total = total * 10 + "0123456789".index(ch)
            return True, -total if "-" in value else total, True
    if kind == "string":
        if quoted:
            return True, value, False
        if number and whole(shown):
            return True, shown, True
    if kind == "boolean":
        if shown in ("true", "false"):
            return True, value, False
        if quoted and value.strip().lower() in ("true", "false"):
            return True, value.strip().lower() == "true", True
    return False, None, False


for _ in range(int(input())):
    case = json.loads(input())
    out = {"args": {}, "changed": [], "refused": []}
    for name in sorted(case["args"]):
        possible, value, new = mend(case["types"][name], case["args"][name])
        if not possible:
            out["refused"].append(name)
            continue
        out["args"][name] = value
        if new:
            out["changed"].append(name)
    print(json.dumps(out, sort_keys=True))
