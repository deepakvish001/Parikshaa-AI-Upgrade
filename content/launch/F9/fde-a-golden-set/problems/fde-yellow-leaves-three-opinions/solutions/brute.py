import json


def opinion_of(person, votes):
    for v in votes:
        if v["who"] == person and v["label"] != "unsure":
            return v["label"]
    return None


def leader(votes):
    hand, left = None, 0
    said = [v["label"] for v in votes if v["label"] != "unsure"]
    for x in said:
        if left == 0:
            hand, left = x, 1
        elif x == hand:
            left += 1
        else:
            left -= 1
    against = sum(x != hand for x in said)
    return hand if len(said) > 1 and len(said) - against > against else None


for _ in range(int(input())):
    c = json.loads(input())
    out = []
    for q in c["questions"]:
        expert = [name for crop, name in c["experts"].items() if crop == q["crop"]]
        tries = [("majority", leader(q["votes"])), ("expert", opinion_of(expert[0], q["votes"]) if expert else None), ("senior", opinion_of(c["senior"], q["votes"])), ("open", None)]
        how, label = [x for x in tries if x[1] is not None or x[0] == "open"][0]
        out.append({"q": q["q"], "label": label, "how": how})
    print(json.dumps(out, sort_keys=True))
