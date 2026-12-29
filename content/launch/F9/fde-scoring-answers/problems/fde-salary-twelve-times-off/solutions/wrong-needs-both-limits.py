import json


def number_report(rules, rows):
    report = {f: {"right": 0, "unit": 0, "high": 0, "low": 0, "missing": 0} for f in rules}
    for row in rows:
        rule, key, read = rules[row["field"]], row["key"], row["read"]

        def close(r, k):
            away = abs(r - k)
            return away <= rule["abs"] and away * 100 <= rule["pct"] * k

        if read is None:
            verdict = "missing"
        elif close(read, key):
            verdict = "right"
        elif close(read * 12, key) or close(read, key * 12):
            verdict = "unit"
        else:
            verdict = "high" if read > key else "low"
        report[row["field"]][verdict] += 1
    return report


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(number_report(case["rules"], case["rows"]), sort_keys=True))


main()
