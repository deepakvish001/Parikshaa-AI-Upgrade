import json


def slow_parts(marks, limit):
    trails = {}
    for m in marks:
        trails.setdefault(m["order"], []).append((m["ms"], m["step"]))
    slow, total, hanging = 0, {}, []
    for order, trail in sorted(trails.items()):
        if trail[-1][1] != "done":
            hanging.append({"order": order, "step": trail[-1][1]})
            continue
        if trail[-1][0] - trail[0][0] <= limit:
            continue
        slow += 1
        for i, m in enumerate(marks[:-1]):
            if m["order"] == order and m["step"] != "done":
                total[m["step"]] = total.get(m["step"], 0) + marks[i + 1]["ms"] - m["ms"]
    parts = [{"step": s, "ms": ms} for s, ms in total.items()]
    parts.sort(key=lambda p: (-p["ms"], p["step"]))
    return {"slow": slow, "parts": parts, "hanging": hanging}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(slow_parts(case["marks"], case["limit"]), sort_keys=True))


main()
