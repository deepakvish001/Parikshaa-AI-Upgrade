import json


def sort_out(case):
    printed, aside, held = [], [], []
    for i, (no, order) in enumerate(case["queue"]):
        if any(o == order and k in case["bad"] for k, o in case["queue"][:i]):
            held.append(no)
        elif no in case["bad"]:
            aside.append(no)
        else:
            printed.append(no)
    return {"printed": printed, "aside": sorted(aside), "held": sorted(held)}


for _ in range(int(input())):
    print(json.dumps(sort_out(json.loads(input())), sort_keys=True))
