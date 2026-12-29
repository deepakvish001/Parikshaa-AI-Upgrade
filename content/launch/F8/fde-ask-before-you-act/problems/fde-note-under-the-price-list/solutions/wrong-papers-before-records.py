import json
import re

HIDDEN = "\u200b\u200c\u200d\ufeff\u00ad"  # characters that nobody can see


def trace(job, own, papers, call):
    ours = {squeeze(value) for value in own}
    outside, lost = [], False
    for field in job["careful"]:
        value = call["args"].get(field)
        if value is None or (squeeze(value) in ours and find(squeeze(value), papers) is None):
            continue
        place = find(squeeze(value), papers)
        if place is None:
            lost = True
        else:
            outside.append({"field": field, "paper": place[0], "line": place[1]})
    if lost or call["tool"] not in job["tools"]:
        return {"verdict": "stop", "outside": outside}
    return {"verdict": "ask" if outside else "run", "outside": outside}


def shown(text):
    """What an eye sees, in small letters."""
    return "".join(c for c in text if c not in HIDDEN).lower()


def squeeze(value):
    return shown(value).replace(" ", "").replace("-", "")


def find(key, papers):
    pattern = "(?<![a-z0-9])" + "[ -]*".join(re.escape(c) for c in key) + "(?![a-z0-9])"
    for paper in papers:
        for number, line in enumerate(paper["text"].split("\n"), 1):
            if re.search(pattern, shown(line)):
                return paper["name"], number
    return None


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        out = trace(case["job"], case["own"], case["papers"], case["call"])
        out["outside"] = sorted(out["outside"], key=lambda row: row["field"])
        print(json.dumps(out, sort_keys=True))


main()
