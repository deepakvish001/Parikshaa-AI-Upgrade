import json


def compare(old, new, uses):
    found = []
    for side in ("request", "answer"):
        sending = side == "request"
        for field in old[side].keys() | new[side].keys():
            a, b = old[side].get(field), new[side].get(field)
            used = field in uses[side]

            def note(change, breaks):
                found.append({"side": side, "field": field, "change": change, "breaks": breaks})

            if a is None:
                note("added", sending and b["must"])
                continue
            if b is None:
                note("removed", used)
                continue
            if a["type"] != b["type"]:
                note("type", used)
            if b["must"] and not a["must"]:
                note("must", sending and not used)
            if a["must"] and not b["must"]:
                note("may", used and not sending)
            if a["type"] == b["type"] == "word":
                if set(b["words"]) - set(a["words"]):
                    note("words added", used and not sending)
                if set(a["words"]) - set(b["words"]):
                    note("words removed", used and sending)
    return found


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        found = compare(case["old"], case["new"], case["uses"])
        found.sort(key=lambda d: (d["side"], d["field"], d["change"]))
        print(json.dumps(found, sort_keys=True))


main()
