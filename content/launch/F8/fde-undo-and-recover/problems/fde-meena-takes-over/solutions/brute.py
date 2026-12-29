import json


def note(goal, question, trace, now, room):
    good = [c for c in trace if c["ok"]]
    must = ["WANTS " + goal, "ASK " + question]
    for clock in sorted({c["until"] for c in good if c["until"]}):
        if clock > now:
            must += ["UNTIL " + clock + " " + c["say"] for c in good if c["until"] == clock]
    may = ["OVER " + c["until"] + " " + c["say"] for c in good if c["until"] and not c["until"] > now]
    bad = []
    for i, c in enumerate(trace):
        if not c["ok"] and not any(d["ok"] and d["tool"] == c["tool"] for d in trace[i + 1:]):
            bad.append("NO " + c["tool"] + ": " + c["why"])
    for i, text in enumerate(bad):
        if text not in bad[:i]:
            may.append(text if bad.count(text) == 1 else text + " (x" + str(bad.count(text)) + ")")
    may += ["DONE " + c["say"] for c in good if not c["until"]]
    out, skipped = list(must), 0
    for text in may:
        if len("\n".join(out + [text])) + 1 <= room:
            out.append(text)
        else:
            skipped += 1
    return out + (["+ " + str(skipped) + " more in the log"] if skipped else [])


for _ in range(int(input())):
    c = json.loads(input())
    print(json.dumps(note(c["goal"], c["question"], c["trace"], c["now"], c["room"]), sort_keys=True))
