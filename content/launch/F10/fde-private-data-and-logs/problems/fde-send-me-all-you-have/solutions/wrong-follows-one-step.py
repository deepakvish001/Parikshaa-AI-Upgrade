import json


def export_for(card, stores, staff_only):
    into = {p["id"]: p["merged_into"] for p in stores["patients"]}

    def last(c):
        while into[c] is not None:
            c = into[c]
        return c

    cards = {c for c in into if c == card or into[c] == card or c == into[card]}
    his = {p["phone"] for p in stores["patients"] if p["id"] in cards}
    others = {p["phone"] for p in stores["patients"] if p["id"] not in cards}

    def clean(item):
        return {k: v for k, v in item.items() if k not in staff_only}

    bills = []
    for bill in stores["bills"]:
        lines = [clean(x) for x in bill["lines"] if x["patient"] in cards]
        if lines:
            bills.append(clean({**bill, "lines": lines, "total": sum(x["paise"] for x in lines)}))

    messages, by_hand = [], []
    for m in stores["messages"]:
        if m["about"] in cards or (m["about"] is None and m["phone"] in his - others):
            messages.append(clean(m))
        elif m["about"] is None and m["phone"] in his:
            by_hand.append(m["id"])
    return {
        "patients": [clean(p) for p in stores["patients"] if p["id"] in cards],
        "reports": [clean(r) for r in stores["reports"] if r["patient"] in cards],
        "bills": bills, "messages": messages, "by_hand": by_hand,
    }


def main():
    for _ in range(int(input())):
        c = json.loads(input())
        print(json.dumps(export_for(c["card"], c["stores"], set(c["staff_only"])), sort_keys=True))


main()
