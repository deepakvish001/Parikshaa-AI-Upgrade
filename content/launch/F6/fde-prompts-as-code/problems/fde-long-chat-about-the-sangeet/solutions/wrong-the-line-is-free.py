import json


def cost(messages):
    """How many tokens these messages need."""
    return sum(3 + (len(m["content"]) + 3) // 4 for m in messages)


def fit(system, turns, limit, cost):
    for start in range(0, len(turns), 2):
        gone, kept = turns[:start], turns[start:]
        content = system
        if gone:
            facts = {}
            for turn in gone:
                facts.update(turn["facts"])
            for turn in kept:
                for name in turn["facts"]:
                    facts.pop(name, None)
            content += f"\nLeft out: {start} messages."
            if facts:
                known = "; ".join(f"{name} = {facts[name]}" for name in sorted(facts))
                content += f" Known so far: {known}."
        messages = [{"role": "system", "content": content}]
        messages += [{"role": t["role"], "content": t["content"]} for t in kept]
        if cost(messages) - cost([messages[0]]) + cost([{"content": system}]) <= limit:
            return messages
    return None


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(fit(case["system"], case["turns"], case["limit"], cost), sort_keys=True))


main()
