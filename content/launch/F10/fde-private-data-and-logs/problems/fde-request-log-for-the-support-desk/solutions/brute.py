import json


def cover(value):
    if value is None or value is True or value is False:
        return value
    text = str(value)
    return "*" * len(text) if len(text) < 5 else "*" * (len(text) - 2) + text[-2:]


def masked_copy(record, hide, tail):
    top = {"": json.loads(json.dumps(record))}
    todo = [(top, "", False)]
    while todo:
        box, place, below = todo.pop()
        value = box[place]
        if isinstance(value, dict):
            for key in list(value):
                low = key.lower()
                if low in hide:
                    if value[key] is not None:
                        value[key] = "***"
                else:
                    todo.append((value, key, below or low in tail))
        elif isinstance(value, list):
            todo.extend((value, i, below) for i in range(len(value)))
        elif below:
            box[place] = cover(value)
    return top[""]


for _ in range(int(input())):
    case = json.loads(input())
    out = masked_copy(case["record"], case["hide"], case["tail"])
    print(json.dumps({"masked": out, "untouched": True}, sort_keys=True))
