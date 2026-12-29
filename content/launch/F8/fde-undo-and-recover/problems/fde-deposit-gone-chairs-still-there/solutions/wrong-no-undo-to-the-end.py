import json


def safe_order(steps):
    left, order, done, first = list(steps), [], set(), None
    last = [s["name"] for s in steps if s["undo"] is None]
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
    order = [n for n in order if n not in last] + [n for n in order if n in last]
    watch = [] if not last else order[order.index([n for n in order if n in last][0]) + 1:]
    return {"order": order, "watch": watch, "stuck": []}


def main():
    for _ in range(int(input())):
        print(json.dumps(safe_order(json.loads(input())), sort_keys=True))


main()
