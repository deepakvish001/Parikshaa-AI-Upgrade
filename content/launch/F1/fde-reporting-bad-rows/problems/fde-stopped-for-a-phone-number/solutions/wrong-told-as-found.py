import json


def sort_rows(levels, rows):
    loaded, stopped, messages = [], [], []
    for r in rows:
        errors, warnings = [], []
        for code in r["found"]:
            level = levels.get(code, "error")
            if level == "error":
                errors.append([r["row"], "error", code])
            elif level == "warning" and code not in r["agreed"]:
                warnings.append([r["row"], "warning", code])
        (stopped if errors else loaded).append(r["row"])
        messages += sorted(errors + warnings, key=lambda m: r["found"].index(m[2]))
    return {"loaded": loaded, "stopped": stopped, "messages": messages}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(sort_rows(case["levels"], case["rows"]), sort_keys=True))


main()
