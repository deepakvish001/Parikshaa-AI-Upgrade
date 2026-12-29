import json


def numbers(state):
    while True:
        state = (state * 1103515245 + 12345) % 2147483648
        yield state >> 12


def replay(case):
    messages, stream = case["messages"], numbers(case["seed"])
    names = []
    for m in messages:
        if m["customer"] not in names:
            names.append(m["customer"])
    right = lambda rows, key: len([1 for m in rows if m[key]])
    won = 0
    for _ in range(case["rounds"]):
        rows = []
        for _ in names:
            name = names[next(stream) % len(names)]
            rows.extend(m for m in messages if m["customer"] == name)
        if right(rows, "new_ok") > right(rows, "old_ok"):
            won += 1
    gain = right(messages, "new_ok") - right(messages, "old_ok")
    return {"gain": gain, "won": won, "real": won * 100 >= case["sure"] * case["rounds"]}


for _ in range(int(input())):
    print(json.dumps(replay(json.loads(input())), sort_keys=True))
