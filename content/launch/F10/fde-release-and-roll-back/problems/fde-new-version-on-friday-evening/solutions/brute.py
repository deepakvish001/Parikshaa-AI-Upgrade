import json
from fractions import Fraction


def streak(marks, what):
    n = 0
    for m in reversed(marks):
        if m != what:
            break
        n += 1
    return n


for _ in range(int(input())):
    c = json.loads(input())
    r = c["rules"]
    since, marks, out = 0, [], []
    for i in range(len(c["minutes"])):
        if out and out[-1] == "go back":
            out.append("go back")
            continue
        part = c["minutes"][max(since, i - r["window"] + 1):i + 1]
        tries, errors = [0, 0], [0, 0]
        for pair in part:
            for g in (0, 1):
                tries[g] += pair[g]["tries"]
                errors[g] += sum(pair[g]["errors"].values()) - sum(pair[g]["errors"].get(k, 0) for k in set(r["ignore"]))
        if tries[0] < r["enough"]:
            out.append("stay")
            continue
        old = Fraction(errors[1], tries[1]) if tries[1] else Fraction(0)
        now = Fraction(errors[0], tries[0]) if tries[0] else Fraction(0)
        marks.append("bad" if errors[0] >= r["least"] and now > r["times"] * old else "good")
        if streak(marks, "bad") == r["bad"]:
            out.append("go back")
        elif streak(marks, "good") == r["good"]:
            out.append("next")
            since, marks = i + 1, []
        else:
            out.append("stay")
    print(json.dumps(out))
