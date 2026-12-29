import json

for _ in range(int(input())):
    case = json.loads(input())
    keep, messages = case["keep"], case["messages"]
    words, held = [], []
    for i, (at, made, name) in enumerate(messages):
        before = {messages[j][2] for j in range(i) if words[j] == "counted"}
        if at - made > keep:
            words.append("old")
        else:
            words.append("repeat" if name in before else "counted")
        held.append(sum(1 for j in range(i + 1) if words[j] == "counted" and at - messages[j][1] <= keep))
    print(json.dumps({"held": held, "words": words}, sort_keys=True))
