import json


def review_guard(messages, rules, good_cost, bad_cost):
    good_stopped = bad_missed = 0
    saving = {r: 0 for r in rules}
    for m in messages:
        fired = list(m["stopped_by"])
        if m["good"] and fired:
            good_stopped += 1
        if not m["good"] and not fired:
            bad_missed += 1
        if len(fired) == 1:
            saving[fired.pop()] += good_cost if m["good"] else -bad_cost
    name = min(saving, key=lambda r: (-saving[r], r), default=None)
    if name is None or saving[name] <= 0:
        return {"good_stopped": good_stopped, "bad_missed": bad_missed, "switch_off": None, "saving": 0}
    return {"good_stopped": good_stopped, "bad_missed": bad_missed, "switch_off": name, "saving": saving[name]}


def main():
    for _ in range(int(input())):
        c = json.loads(input())
        print(json.dumps(review_guard(c["messages"], c["rules"], c["good_cost"], c["bad_cost"]), sort_keys=True))


main()
