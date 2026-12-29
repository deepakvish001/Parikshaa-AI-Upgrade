import json
import re


def group_errors(lines, top):
    def mask(m):
        before = m.string[m.start() - 1] if m.start() > 0 else " "
        return m.group() if re.match("[A-Za-z]", before) else "#"

    groups = {}
    for row in lines:
        pattern = re.sub(r'"[^"]*"', '"*"', row["text"])
        pattern = re.sub(r"[0-9]+(?:[.,][0-9]+)*", mask, pattern)
        g = groups.setdefault(pattern, {"pattern": pattern, "count": 0, "first": row["at"], "example": row["text"]})
        g["count"] += 1
    ranked = sorted(groups.values(), key=lambda g: (-g["count"], g["pattern"]))
    return {"groups": ranked[:top], "kinds": len(ranked), "rest": sum(g["count"] for g in ranked[top:])}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(group_errors(case["lines"], case["top"]), sort_keys=True))


main()
