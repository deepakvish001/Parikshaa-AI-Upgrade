import json


def night(case):
    clock, made, tokens = 0, [], []
    for seconds in case["work"]:
        fresh = False
        if made:
            began, life = made[-1]
            left = life - (clock - began)
            half = life // 2
            fresh = left > (half if half < 60 else 60)
        if not fresh:
            i = len(made)
            r = case["signins"][i] if i < len(case["signins"]) else case["signins"][-1]
            made.append((clock, r["expires_in"]))
            clock += r["takes"]
        tokens.append("t%d" % len(made))
        clock += seconds
    return {"tokens": tokens, "signins": [began for began, _ in made]}


for _ in range(int(input())):
    print(json.dumps(night(json.loads(input())), sort_keys=True))
