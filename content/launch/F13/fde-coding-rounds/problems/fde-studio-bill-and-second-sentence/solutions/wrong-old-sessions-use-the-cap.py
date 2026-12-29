import json


def minutes(text):
    return int(text[:2]) * 60 + int(text[3:])


def bill(sessions, change):
    first, second = map(minutes, change["evening"])
    out, left = {}, {}
    for s in sorted(sessions, key=lambda s: (s["from"], s["id"])):
        start, end = minutes(s["from"]), minutes(s["to"])
        eighths, new = 0, s.get("moved", s["booked"]) >= change["from"]
        for quarter in range(start, end, 15):
            eighths += 3 if new and first <= quarter < second else 2
        price = (2 * eighths * s["rate"] + 8) // 16
        key = (s["band"], s["day"])
        rest = left.setdefault(key, change["most"])
        if not new:
            left[key] = max(0, rest - price)
        if new:
            price = min(price, rest)
            left[key] = rest - price
        out[s["id"]] = price
    return out


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(bill(case["sessions"], case["change"]), sort_keys=True))


main()
