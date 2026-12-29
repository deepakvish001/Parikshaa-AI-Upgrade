import json


def alone(replies, max_tries):
    """Every call of one chat: the errors sent with it, and how the chat stands after it."""
    calls, answers = [], []
    for k in range(max_tries):
        sent = answers[-1]["errors"] if answers else []
        r = replies[k] if k < len(replies) else replies[-1]
        state = "tries" if k + 1 == max_tries else "calls"
        if r is not None:
            if r["errors"] == []:
                state = "done"
            elif answers and set(r["errors"]) == set(sent):
                state = "stuck"
            answers.append(r)
        best = min(answers, key=lambda a: len(a["errors"]))["request"] if answers else None
        calls.append((sent, state, best))
        if state != "calls":
            break
    return calls


for _ in range(int(input())):
    case = json.loads(input())
    chats = case["chats"]
    lives = [alone(c["replies"], case["max_tries"]) for c in chats]
    plan = sorted((k, i) for i, life in enumerate(lives) for k in range(len(life)))[:case["calls"]]
    result = {c["id"]: {"status": "calls", "request": None} for c in chats}
    for k, i in plan:
        result[chats[i]["id"]] = {"status": lives[i][k][1], "request": lives[i][k][2]}
    print(json.dumps({"asked": [[chats[i]["id"], lives[i][k][0]] for k, i in plan], "result": result}, sort_keys=True))
