import json


def play(case):
    clock, ran = case["waited"], []
    todo = list(case["steps"])
    while todo:
        step = todo.pop(0)
        free = case["deadline"] - clock
        for later in todo:
            if later["must"]:
                free -= later["least"]
        if free > step["limit"]:
            free = step["limit"]
        if free < step["least"]:
            if step["must"]:
                return "late", ran, clock
            continue
        ran.append([step["name"], free])
        in_time = step["takes"] <= free
        clock += step["takes"] if in_time else free
        if step["must"] and not (in_time and step["ok"]):
            return "failed", ran, clock
    return "done", ran, clock


for _ in range(int(input())):
    end, ran, clock = play(json.loads(input()))
    print(json.dumps({"end": end, "ran": ran, "at": clock}, sort_keys=True))
