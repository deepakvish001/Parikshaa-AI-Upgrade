import sys
import json


class Agent:
    """The changed agent: it asks what it asks and notes the answers it got."""

    def __init__(self, calls, text):
        self.calls, self.text, self.at, self.given = calls, text, 0, []

    def next(self, answer):
        if self.at > 0:
            self.given.append(json.loads(json.dumps(answer)))
        self.at += 1
        if self.at > len(self.calls) + 1:
            sys.exit("the agent was asked again after it was done")
        if self.at == len(self.calls) + 1:
            return {"done": self.text}
        return json.loads(json.dumps(self.calls[self.at - 1]))


def replay(trace, agent, changing, ignore):
    def strip(x):
        if isinstance(x, dict):
            return {k: strip(v) for k, v in x.items() if k not in ignore}
        return [strip(v) for v in x] if isinstance(x, list) else x

    def key(call):
        return json.dumps([call["tool"], strip(call["args"])], sort_keys=True)

    walls, sections = [], [{}]
    for record in trace:
        if record["tool"] in changing:
            walls.append(record)
            sections.append({})
        else:
            sections[-1].setdefault(key(record), []).append(record["answer"])
    here, asked, used = 0, {}, 0
    call = agent.next(None)
    while "done" not in call:
        k = key(call)
        wall = walls[here] if here < len(walls) else None
        if call["tool"] in changing and wall and key(wall) == k:
            answer = wall["answer"]
            here, asked, used = here + 1, {}, used + 1
        elif call["tool"] not in changing and k in sections[here]:
            answers, before = sections[here][k], asked.get(k, 0)
            answer = answers[min(before, len(answers) - 1)]
            if answer is None:
                return {"end": "left", "call": call, "recorded": {"tool": wall["tool"], "args": wall["args"]} if wall else None}
            used += before < len(answers)
            asked[k] = before + 1
        else:
            recorded = {"tool": wall["tool"], "args": wall["args"]} if wall else None
            return {"end": "left", "call": call, "recorded": recorded}
        call = agent.next(answer)
    return {"end": "done", "text": call["done"], "not_asked": len(trace) - used}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        agent = Agent(case["calls"], case["text"])
        returned = replay(case["trace"], agent, case["changing"], case["ignore"])
        print(json.dumps({"given": agent.given, "returned": returned}, sort_keys=True))


main()
