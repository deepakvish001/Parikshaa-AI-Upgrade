import json


def judge_file(rows, findings, limits):
    bad, held = set(), {}
    for f in findings:
        if f["level"] == "error":
            bad.add(f["row"])
        held.setdefault(f["problem"], set()).add(f["row"])

    def too_many(count, percent):
        return count > limits["few"] and 100 * count > percent * rows

    problem = min(held, key=lambda p: (-len(held[p]), p), default="")
    most = len(held.get(problem, ()))
    if rows == 0:
        verdict, reason = "reject", "no rows"
    elif too_many(len(bad), limits["reject"]):
        verdict, reason = "reject", "bad rows"
    elif len(bad) > limits["few"] and too_many(most, limits["same"]):
        verdict, reason = "hold", "same: " + problem
    elif too_many(len(bad), limits["hold"]):
        verdict, reason = "hold", "bad rows"
    else:
        verdict, reason = "accept", "ok"
    return {"verdict": verdict, "reason": reason, "bad": len(bad), "load": rows - len(bad) if verdict == "accept" else 0}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(judge_file(case["rows"], case["findings"], case["limits"]), sort_keys=True))


main()
