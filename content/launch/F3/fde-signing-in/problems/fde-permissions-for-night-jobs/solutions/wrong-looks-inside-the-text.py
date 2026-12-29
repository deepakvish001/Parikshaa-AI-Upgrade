import json


def check_access(rules, granted, calls):
    def fits(rule, call):
        want, got = rule.split("/"), call.split("?")[0].split("/")
        return len(want) == len(got) and all(a == b or a.startswith("{") for a, b in zip(want, got))

    def covered(word, have):
        text = " ".join(have)
        return word in text or (word.endswith(".read") and word[:-5] + ".write" in text)

    have = set(granted.split())
    refused, unknown, missing = [], [], set()
    for call in calls:
        needs = next((r["needs"] for r in rules if fits(r["call"], call)), None)
        if needs is None:
            unknown.append(call)
            continue
        short = {word for word in needs if not covered(word, have)}
        if short:
            refused.append(call)
            missing |= short
    ask = sorted(w for w in missing if not covered(w, missing - {w}))
    return {"refused": refused, "unknown": unknown, "ask": ask}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(check_access(case["rules"], case["granted"], case["calls"]), sort_keys=True))


main()
