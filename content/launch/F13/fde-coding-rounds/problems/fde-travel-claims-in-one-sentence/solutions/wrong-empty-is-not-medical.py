import json


def decide(rules, claim):
    strict = ["refuse", "director", "manager", "pass"]
    tests = {
        "is": lambda a, b: a == b,
        "is not": lambda a, b: a != b,
        "below": lambda a, b: a < b,
        "at most": lambda a, b: a <= b,
        "above": lambda a, b: a > b,
        "at least": lambda a, b: a >= b,
        "in": lambda a, b: a in b,
    }

    def holds(condition):
        value = claim.get(condition[0])
        if condition[1] == "missing":
            return value is None
        if value is None:
            return condition[1] == "is not"
        return tests[condition[1]](value, condition[2])

    said = {}
    for rule in rules:
        if all(map(holds, rule["all"])) and not any(map(holds, rule.get("unless", []))):
            said.setdefault(rule["then"], []).append(rule["name"])
    for answer in strict:
        if answer in said:
            return {"answer": answer, "because": said[answer]}
    return {"answer": "manager", "because": []}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        answers = [decide(case["rules"], dict(claim)) for claim in case["claims"]]
        print(json.dumps(answers, sort_keys=True))


main()
