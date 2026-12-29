import json
from fractions import Fraction


def play(case):
    c, s = case["cheap_cost"], case["strong_cost"]
    diary, results, nc, ns = [], [], 0, 0
    for q in case["questions"]:
        good = q["cheap"] is not None and q["cheap"] == q["right"]
        fine = q["strong"] is not None and q["strong"] == q["right"]
        before = [ok for topic, ok in diary if topic == q["topic"]]
        begin_cheap = True
        if len(before) >= case["trial"]:
            fails = Fraction(before.count(False), len(before))
            begin_cheap = c + fails * s < s
        if begin_cheap:
            nc += 1
            diary.append((q["topic"], good))
        if begin_cheap and good:
            results.append({"id": q["id"], "by": "cheap", "answer": q["cheap"]})
            continue
        ns += 1
        results.append({"id": q["id"], "by": "strong" if fine else "teacher", "answer": q["strong"] if fine else None})
    return {"results": results, "cheap_calls": nc, "strong_calls": ns, "spent": nc * c + ns * s}


for _ in range(int(input())):
    print(json.dumps(play(json.loads(input())), sort_keys=True))
