import json

for _ in range(int(input())):
    c = json.loads(input())
    parts = {p["id"]: dict(p) for p in c["parts"]}
    past, replies = [], []
    for s in c["steps"]:
        if "edit" in s:
            parts[s["edit"]]["rev"] += 1
            continue
        if "share" in s:
            parts[s["share"]]["readers"] = s["readers"]
            continue
        given = []
        for i in c["finds"].get(s["ask"], []):
            readers = parts[i]["readers"]
            allowed = s["who"] in readers or any(g in readers for g in c["people"][s["who"]])
            if allowed and len(given) < c["k"]:
                given.append("%s.%d" % (i, parts[i]["rev"]))
        if not given:
            replies.append("No file found")
            continue
        text = None
        for q, g, was in past:
            if q == s["ask"] and g == given:
                text = was
        if text is None:
            text = "answer %d from %s" % (len(past) + 1, ", ".join(given))
            past.append((s["ask"], given, text))
        replies.append(text)
    print(json.dumps({"calls": len(past), "replies": replies}, sort_keys=True))
