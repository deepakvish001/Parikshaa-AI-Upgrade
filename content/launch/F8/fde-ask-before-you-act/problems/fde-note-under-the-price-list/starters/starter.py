import json
import re

HIDDEN = "\u200b\u200c\u200d\ufeff\u00ad"  # characters that nobody can see


def trace(job, own, papers, call):
    # TODO: where did each careful value come from?
    return {"verdict": "run", "outside": []}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        out = trace(case["job"], case["own"], case["papers"], case["call"])
        out["outside"] = sorted(out["outside"], key=lambda row: row["field"])
        print(json.dumps(out, sort_keys=True))


main()
