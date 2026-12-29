import json


def price(messages):
    return sum(3 + -(-len(m["content"]) // 4) for m in messages)


def all_answers(system, turns):
    for first in range(len(turns)):
        if turns[first]["role"] != "user":
            continue
        head = system
        if first > 0:
            head += "\nLeft out: " + str(first) + " messages."
            names = sorted({f for x in turns[:first] for f in x["facts"]})
            said = []
            for f in names:
                if any(f in x["facts"] for x in turns[first:]):
                    continue
                last = [x["facts"][f] for x in turns[:first] if f in x["facts"]][-1]
                said.append(f + " = " + last)
            if said:
                head += " Known so far: " + "; ".join(said) + "."
        yield [{"role": "system", "content": head}] + [{"role": x["role"], "content": x["content"]} for x in turns[first:]]


for _ in range(int(input())):
    case = json.loads(input())
    good = [a for a in all_answers(case["system"], case["turns"]) if price(a) <= case["limit"]]
    print(json.dumps(max(good, key=len) if good else None, sort_keys=True))
