import json

FAR = 10 ** 12


def verdict(case, machine, at):
    if machine == "gateway":
        least = most = 0
    else:
        highs = sorted(m["got"] - m["sent"] for m in case["messages"] if m["to"] == machine)
        lows = sorted(m["sent"] - m["got"] for m in case["messages"] if m["from"] == machine)
        most = highs[0] if highs else FAR
        least = lows[-1] if lows else -FAR
    if least > most:
        return "clock changed"
    could = {at - offset < case["cutoff"] for offset in (least, most)}
    if len(could) == 2:
        return "cannot say"
    return "before" if could == {True} else "not before"


def answer(case):
    offsets = {}
    for m in case["messages"]:
        name = m["to"] if m["from"] == "gateway" else m["from"]
        if name in offsets:
            continue
        lows = sorted(x["sent"] - x["got"] for x in case["messages"] if x["from"] == name)
        highs = sorted(x["got"] - x["sent"] for x in case["messages"] if x["to"] == name)
        offsets[name] = [lows[-1] if lows else None, highs[0] if highs else None]
    seen = {}
    out = []
    for a in case["asked"]:
        key = (a["machine"], a["at"])
        if key not in seen:
            seen[key] = verdict(case, *key)
        out.append(seen[key])
    return {"offsets": offsets, "verdicts": out}


for _ in range(int(input())):
    print(json.dumps(answer(json.loads(input())), sort_keys=True))
