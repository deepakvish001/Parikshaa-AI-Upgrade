import json


def safe_order(steps):
    left, order, done, first = list(steps), [], set(), None
    done = {n for s in steps for n in s["needs"]} - {s["name"] for s in steps}
    while left:
        ready = [s for s in left if done.issuperset(s["needs"])]
        if not ready:
            return {"order": [], "watch": [], "stuck": [s["name"] for s in left]}
        safe = [s for s in ready if s["undo"] is not None]
        step = safe[0] if safe else ready[0]
        if not safe and first is None:
            first = len(order)
        order.append(step["name"])
        done.add(step["name"])
        left.remove(step)
    watch = [] if first is None else order[first + 1:]
    return {"order": order, "watch": watch, "stuck": []}


def main():
    for _ in range(int(input())):
        print(json.dumps(safe_order(json.loads(input())), sort_keys=True))


main()
