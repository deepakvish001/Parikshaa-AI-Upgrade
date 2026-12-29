import json


def run(case):
    worked, answers, desk = [], [], []

    def ask(tool, args):
        desk.append([tool, args])
        if len(desk) in case["refuse"]:
            return {"ok": False, "why": "not now"}
        return {"ok": True, "ref": "D-" + str(len(desk))}

    for c in case["calls"]:
        card = case["cards"].get(c["tool"])
        if card is None:
            answers.append(ask(c["tool"], c["args"]))
            continue
        for old, answer in worked:
            if old["request"] != c["request"] or old["tool"] != c["tool"]:
                continue
            names = set(old["args"]) | set(c["args"])
            differ = {k for k in names if old["args"].get(k) != c["args"].get(k)}
            if differ & set(card["same"]):
                continue
            if differ - set(card["free"]):
                answers.append({"ok": False, "why": "done before", "first": old["args"]})
            else:
                answers.append(answer)
            break
        else:
            answer = ask(c["tool"], c["args"])
            if answer["ok"]:
                worked.append((c, answer))
            answers.append(answer)
    return {"answers": answers, "desk": desk}


for _ in range(int(input())):
    print(json.dumps(run(json.loads(input())), sort_keys=True))
