import json


TYPES = {"text": str, "whole": int, "yesno": bool}


def problem_of(value, field):
    if value is None or (isinstance(value, str) and not value.strip()):
        return "missing" if field["required"] else None
    if field["type"] == "whole" and not isinstance(value, bool):
        try:
            value = int(value)
        except (TypeError, ValueError):
            return "wrong type"
    if type(value) is not TYPES[field["type"]]:
        return "wrong type"
    if field["type"] == "whole" and not field.get("min", value) <= value <= field.get("max", value):
        return "out of range"
    if field["type"] == "text" and "allowed" in field and value not in field["allowed"]:
        return "not allowed"
    return None


def check_request(request, fields):
    found = []
    for field in fields:
        problem = problem_of(request.get(field["name"]), field)
        if problem:
            found.append({"field": field["name"], "problem": problem})
    known = {field["name"] for field in fields}
    for key in sorted(request):
        if key not in known:
            found.append({"field": key, "problem": "unknown field"})
    return found


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(check_request(case["request"], case["fields"]), sort_keys=True))


main()
