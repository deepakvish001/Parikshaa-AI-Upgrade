import json

for _ in range(int(input())):
    messages = json.loads(input())["messages"]
    ignored = 0
    for i, m in enumerate(messages):
        if any(e["shift"] == m["shift"] and e["version"] >= m["version"] for e in messages[:i]):
            ignored += 1
    board = {}
    for shift in {m["shift"] for m in messages}:
        last = max((m for m in messages if m["shift"] == shift), key=lambda m: m["version"])
        if "cancelled" not in last:
            board[shift] = {"start": last["start"], "worker": last["worker"]}
    print(json.dumps({"board": board, "ignored": ignored}, sort_keys=True))
