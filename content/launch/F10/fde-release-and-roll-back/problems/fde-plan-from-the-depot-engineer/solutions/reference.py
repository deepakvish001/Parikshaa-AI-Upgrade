import json


def first_bad_night(columns, versions, running, plan):
    required = dict(columns)
    gaps = set()
    on = set(running)
    for night, step in enumerate(plan, 1):
        do, c = step["do"], step.get("column")
        if do == "add":
            required[c] = False
            gaps.add(c)
        elif do == "fill":
            if step["from"] not in gaps:
                gaps.discard(c)
        elif do in ("require", "free"):
            required[c] = do == "require"
        elif do == "drop":
            del required[c]
            gaps.discard(c)
        elif do == "start":
            on.add(step["version"])
        else:
            on.discard(step["version"])

        reads = {x for v in on for x in versions[v]["reads"]}
        writes = {x for v in on for x in versions[v]["writes"]}
        skipped = {x for x in required if any(x not in versions[v]["writes"] for v in on)}
        gaps |= {x for x in skipped if not required[x]}

        gone = (reads | writes) - set(required)
        refused = {x for x in required if required[x] and (x in gaps or x in skipped)}
        for why, found in (("gone", gone), ("refused", refused), ("gaps", reads & gaps)):
            if found:
                return {"night": night, "why": why, "column": min(found)}
    return None


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(first_bad_night(case["columns"], case["versions"], case["running"], case["plan"]), sort_keys=True))


main()
