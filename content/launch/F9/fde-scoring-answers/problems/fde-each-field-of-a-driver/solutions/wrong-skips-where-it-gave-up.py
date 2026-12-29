import json


def field_report(fields, resumes):
    report = {f: {"right": 0, "wrong": 0, "missing": 0, "invented": 0} for f in fields}
    for r in resumes:
        read = r["read"]
        if read is None:
            continue
        for f in fields:
            want, got = r["key"].get(f), read.get(f)
            no_want, no_got = want is None or want == "", got is None or got == ""
            if no_want and no_got:
                continue
            if no_want:
                report[f]["invented"] += 1
            elif no_got:
                report[f]["missing"] += 1
            elif json.dumps(want) == json.dumps(got):
                report[f]["right"] += 1
            else:
                report[f]["wrong"] += 1

    def bad(f):
        return report[f]["wrong"] + report[f]["missing"] + report[f]["invented"]

    worst = max(fields, key=bad)
    return {"fields": report, "check_first": worst if bad(worst) else None}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(field_report(case["fields"], case["resumes"]), sort_keys=True))


main()
