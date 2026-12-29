import json

BUSY = "The hotel system is busy. Make the same call once more."
STOP = "This tool does not work now. Offer the guest the front desk."

for _ in range(int(input())):
    case = json.loads(input())
    tool, args, log = case["tool"], case["args"], []
    if "gives" in tool:
        reply = {"ok": True, "result": tool["gives"]}
    elif "busy" in tool:
        reply = {"ok": False, "next": "repeat", "message": BUSY}
    elif "breaks" in tool:
        kind, text = tool["breaks"]
        log = [repr(text) if kind == "KeyError" else text]
        reply = {"ok": False, "next": "stop", "message": STOP}
    else:
        field, allowed = tool["bad"]
        words = [field, "is", "missing."]
        for name in args:
            if name == field:
                words = [field, "was", json.dumps(args[name], ensure_ascii=False) + "."]
        words += ["Use", "one", "of:"]
        named = 0
        for text in allowed:
            if named == 5:
                break
            named += 1
            words.append(text + ",")
        words[-1] = words[-1][:-1]
        left = len(allowed) - named
        words[-1] += " and %d more." % left if left else "."
        reply = {"ok": False, "next": "fix", "message": " ".join(words)}
    print(json.dumps({"reply": reply, "log": log, "runs": 1}, sort_keys=True))
