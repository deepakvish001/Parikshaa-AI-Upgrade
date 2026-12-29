import json


def watch_calls(calls, changing, limit):
    asked, asked_changing, verdicts = {}, {}, []
    for call in calls:
        changes = call["tool"] in changing
        counts = asked_changing if changes else asked
        key = json.dumps([call["tool"], call["args"]], sort_keys=True)
        for other in list(counts):
            if other != key:
                del counts[other]
        before = counts.get(key, 0)
        counts[key] = before + 1
        if before > limit:
            verdicts.append("stop")
            break
        verdicts.append("run" if before < limit else "warn")
        if changes and before < limit:
            asked.clear()
    return verdicts


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(watch_calls(case["calls"], case["changing"], case["limit"])))


main()
