import json


def what_jumped(last, now, columns, limits):
    before, after = {}, {}
    for side, rows in ((before, last), (after, now)):
        for r in rows:
            side.setdefault(r["school"], set()).add(r["id"])
    where = {r["id"]: r["school"] for r in now}
    partner = {}
    for old in sorted(set(before) - set(after)):
        seen = {}
        for child in before[old]:
            code = where.get(child)
            if code is not None and code not in before:
                seen[code] = seen.get(code, 0) + 1
        for code, both in seen.items():
            enough_of_old = 100 * both >= limits["alike"] * len(before[old])
            enough_of_new = 100 * both >= limits["alike"] * len(after[code])
            if enough_of_old and enough_of_new:
                partner[old] = code
    pairs = [(code, code) for code in before if code in after] + list(partner.items())
    moved = []
    for old, code in pairs:
        was, is_now = len(before[old]), len(after[code])
        change = abs(is_now - was)
        if change >= limits["least"] and 100 * change > limits["percent"] * is_now:
            moved.append({"school": code, "was": was, "now": is_now})
    moved.sort(key=lambda m: (-abs(m["now"] - m["was"]), m["school"]))
    blanks = []
    for column in columns:
        was, is_now = (sum(r.get(column) in (None, "") for r in rows) for rows in (last, now))
        if 100 * (is_now * len(last) - was * len(now)) > limits["points"] * len(last) * len(now):
            blanks.append({"column": column, "was": was, "now": is_now})
    return {
        "renamed": [[old, code] for old, code in partner.items()],
        "gone": sorted(set(before) - set(after) - set(partner)),
        "new": sorted(set(after) - set(before) - set(partner.values())),
        "moved": moved,
        "blanks": blanks,
    }


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(what_jumped(case["last"], case["now"], case["columns"], case["limits"]), sort_keys=True))


main()
