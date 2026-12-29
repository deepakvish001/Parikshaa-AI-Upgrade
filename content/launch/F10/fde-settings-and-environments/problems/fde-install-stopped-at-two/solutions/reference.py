import json


def missing_settings(needed, settings):
    missing = []
    for entry in needed:
        if "when" in entry and settings.get(entry["when"]) is not True:
            continue
        value = settings.get(entry["name"])
        if value is None or (isinstance(value, str) and value.strip() == ""):
            missing.append(entry["name"])
    return missing


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(missing_settings(case["needed"], case["settings"])))


main()
