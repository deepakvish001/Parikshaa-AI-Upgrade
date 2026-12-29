import json


def enough(pilot, points):
    def report(kind, rows):
        m = len(rows)
        good = (sum(r["old"] for r in pilot) + 1) * (m + 2) / (len(pilot) + 2)
        good = int(good) if good == int(good) else round(good)
        bad = m + 2 - good
        differ = sum(r["old"] != r["new"] for r in rows) + 1

        def same(x):
            return -(-8 * differ * 10000 // ((m + 2) * x * x))

        apart = -(-16 * good * bad * 10000 // ((m + 2) ** 2 * points * points))
        sees = next((x for x in range(1, 101) if same(x) <= m), None)
        return {"kind": kind, "have": m, "apart": apart, "same": same(points), "sees": sees}

    groups = {}
    for r in pilot:
        groups.setdefault(r["kind"], []).append(r)
    return [report("all", pilot)] + [report(k, groups[k]) for k in sorted(groups)]


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(enough(case["pilot"], case["points"]), sort_keys=True))


main()
