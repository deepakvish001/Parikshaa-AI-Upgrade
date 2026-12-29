import json

KIND = {str: "string", int: "integer", bool: "boolean"}


def problem(schema, args, name):
    if name not in schema:
        return "unknown"
    rule, value = schema[name], args.get(name)
    if value is None:
        return "missing" if rule.get("required", False) else ""
    if KIND.get(type(value)) != rule["type"]:
        return "type"
    if "allowed" in rule and rule["allowed"].count(value) == 0:
        return "not_allowed"
    if "min" in rule and value < rule["min"]:
        return "too_small"
    if "max" in rule and value > rule["max"]:
        return "too_big"
    return ""


for _ in range(int(input())):
    case = json.loads(input())
    names = sorted(set(case["schema"]) | set(case["args"]))
    found = [[x, problem(case["schema"], case["args"], x)] for x in names]
    print(json.dumps([pair for pair in found if pair[1]]))
