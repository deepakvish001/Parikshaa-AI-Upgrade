import json


def check_arguments(schema, args):
    problems = [{"field": name, "problem": "unknown"} for name in args if name not in schema]

    def right_type(value, kind):
        if kind == "integer":
            return isinstance(value, int) and not isinstance(value, bool)
        return isinstance(value, bool if kind == "boolean" else str)

    for name, rule in schema.items():
        value = args.get(name)
        what = None
        if value is None:
            if rule.get("required"):
                what = "missing"
        elif not right_type(value, rule["type"]):
            what = "type"
        elif "allowed" in rule and value not in rule["allowed"]:
            what = "not_allowed"
        elif "min" in rule and value < rule["min"]:
            what = "too_small"
        elif "max" in rule and value > rule["max"]:
            what = "too_big"
        if what:
            problems.append({"field": name, "problem": what})
            break
    return problems


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        problems = check_arguments(case["schema"], case["args"])
        print(json.dumps(sorted([p["field"], p["problem"]] for p in problems)))


main()
