import json


def verdict(code, table, listing):
    listed = code in listing["codes"]
    for row in table:
        if (row["site"], row["code"]) == (listing["site"], code):
            if row["by_hand"] or row["saved_at"] > listing["made_at"]:
                return None
            if row["gone"]:
                return "back" if listed else None
            return None if listed else "gone"
    return "new" if listed else None


for _ in range(int(input())):
    c = json.loads(input())
    answer = {"new": [], "back": [], "gone": []}
    for code in sorted({r["code"] for r in c["table"]} | set(c["listing"]["codes"])):
        v = verdict(code, c["table"], c["listing"])
        if v:
            answer[v].append(code)
    print(json.dumps(answer, sort_keys=True))
