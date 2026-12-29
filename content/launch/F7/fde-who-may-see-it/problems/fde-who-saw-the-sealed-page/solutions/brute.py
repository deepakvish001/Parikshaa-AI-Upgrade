import json


def spread(start, answers):
    got, grew = set(start), True
    while grew:
        grew = False
        for a in answers:
            if a["id"] not in got and got.intersection(a["used"]):
                got.add(a["id"])
                grew = True
    return got


for _ in range(int(input())):
    c = json.loads(input())
    answers = [x for x in c["trail"] if x["kind"] == "answer"]
    known = {a["id"] for a in answers}
    named = {i for a in answers for i in a["used"]} | {x["id"] for x in c["trail"] if x["kind"] == "pass"}
    yes = spread([a["id"] for a in answers if any(f == c["file"] and r >= c["rev"] for f, r in a["sources"])], answers)
    doubt = spread(named - known, answers) - yes
    saw, unclear = [], []
    for who in sorted({x["who"] for x in c["trail"]}):
        own = [x for x in c["trail"] if x["who"] == who]
        opened = [x["at"] for x in own if x["kind"] == "open" and x["file"] == c["file"] and x["rev"] >= c["rev"]]
        read = [x for x in own if x["kind"] != "open" and x["id"] in yes]
        times = opened + [x["at"] for x in read]
        if times:
            first = min(times)
            how = "file" if first in opened else min(x["id"] for x in read if x["at"] == first)
            saw.append({"who": who, "at": first, "how": how})
        elif any(x["kind"] != "open" and x["id"] in doubt for x in own):
            unclear.append(who)
    saw.sort(key=lambda s: s["at"])
    print(json.dumps({"saw": saw, "unclear": unclear}, sort_keys=True))
