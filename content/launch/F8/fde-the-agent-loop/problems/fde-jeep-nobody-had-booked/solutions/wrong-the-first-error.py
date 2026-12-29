import json


def last_word(parts, trace):
    state = {part: ("none", "not started.") for part in parts}
    for entry in trace:
        if entry["from"] != "tool":
            continue
        part, did = entry["part"], entry["did"]
        now = state[part][0]
        if did == "search":
            if now == "none":
                state[part] = ("looked", "only looked at, not booked.")
        elif not entry["ok"]:
            if did != "cancel" and now not in ("held", "booked", "failed"):
                state[part] = ("failed", f"not booked, the last try failed: {entry['error']}.")
        elif did == "hold":
            state[part] = ("held", f"held until {entry['until']}, not booked, reference {entry['ref']}.")
        elif did == "book":
            state[part] = ("booked", f"booked, reference {entry['ref']}.")
        else:
            state[part] = ("cancelled", "cancelled.")
    booked = sum(1 for s in state.values() if s[0] == "booked")
    first = f"I could not finish this plan. {booked} of {len(parts)} parts are booked."
    return [first] + [f"{part}: {state[part][1]}" for part in parts]


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(last_word(case["parts"], case["trace"])))


main()
