import json


def play(case):
    calls, owner = case["calls"], case["owner"]
    writes = [i for i, c in enumerate(calls) if case["kinds"].get(c["tool"], "write") != "read"]
    open_ones = [i for i in writes if owner.get(calls[i]["id"]) is None]
    first = open_ones[0] if open_ones else len(calls)
    answers = []
    for i, c in enumerate(calls):
        if i in writes and i >= first:
            answers.append({"status": "waiting"})
        elif i in writes and owner[c["id"]] == "no":
            answers.append({"status": "refused"})
        else:
            answers.append({"status": "done", "result": c["gives"]})
    return {
        "answers": answers,
        "asked": [calls[i]["id"] for i in writes if i <= first],
        "ran": [c["id"] for c, a in zip(calls, answers) if a["status"] == "done"],
    }


for _ in range(int(input())):
    print(json.dumps(play(json.loads(input())), sort_keys=True))
