import json


def handover(goal, question, trace, now, room):
    worked, open_no = set(), []
    for call in reversed(trace):
        if call["ok"]:
            worked.add(call["tool"])
        elif call["tool"] not in worked:
            open_no.append((call["tool"], call["why"]))
    count = {}
    for key in reversed(open_no):
        count[key] = count.get(key, 0) + 1
    runs, over, done = [], [], []
    for call in trace:
        if not call["ok"]:
            continue
        if call["until"] is None:
            done.append(f"DONE {call['say']}")
        elif call["until"] > now:
            runs.append((call["until"], call["say"]))
        else:
            over.append(f"OVER {call['until']} {call['say']}")
    runs.sort(key=lambda r: r[0])
    note = [f"WANTS {goal}", f"ASK {question}"] + [f"UNTIL {u} {say}" for u, say in runs]
    refused = [f"NO {tool}: {why}" + (f" (x{k})" if k > 1 else "") for (tool, why), k in count.items()]
    used, left_out = sum(len(x) + 1 for x in note), 0
    for text in over + refused + done:
        if not left_out and used + len(text) + 1 <= room:
            note.append(text)
            used += len(text) + 1
        else:
            left_out += 1
    if left_out:
        note.append(f"+ {left_out} more in the log")
    return note


def main():
    for _ in range(int(input())):
        c = json.loads(input())
        print(json.dumps(handover(c["goal"], c["question"], c["trace"], c["now"], c["room"]), sort_keys=True))


main()
