import json

LOOK = {"tight": {"separators": (",", ":")}, "spaced": {}, "lines": {"indent": 1}}


def reply(case, have):
    again = [x for x in case["travellers"] if x["ref"] in have]
    again = again[len(again) - min(len(again), case["repeats"]):]
    rest = [x for x in case["travellers"] if x["ref"] not in have]
    text = json.dumps({**case["before"], "travellers": again + rest, **case["after"]}, ensure_ascii=False, **LOOK[case["style"]])
    return text[:case["room"]], len(text) > case["room"]


def rescued(text):
    for i in range(len(text) - 1, -1, -1):
        if text[i] == "}":
            try:
                return json.loads(text[:i + 1] + "]}")["travellers"]
            except (ValueError, KeyError):
                pass
    return []


for _ in range(int(input())):
    case = json.loads(input())
    held, calls, complete = {}, [], None
    while complete is None:
        calls.append(len(held))
        text, cut = reply(case, list(held))
        found = rescued(text) if cut else json.loads(text)["travellers"]
        size = len(held)
        for x in found:
            held.setdefault(x["ref"], x)
        if not cut or len(held) == size:
            complete = not cut
    print(json.dumps({"answer": {"travellers": list(held.values()), "complete": complete}, "calls": calls}, sort_keys=True))
