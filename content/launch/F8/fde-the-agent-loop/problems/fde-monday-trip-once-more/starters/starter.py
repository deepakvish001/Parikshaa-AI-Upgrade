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
    # TODO: answer the agent from the record, as long as the record can
    return {"end": "left", "call": None, "recorded": None}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        agent = Agent(case["calls"], case["text"])
        returned = replay(case["trace"], agent, case["changing"], case["ignore"])
        print(json.dumps({"given": agent.given, "returned": returned}, sort_keys=True))


main()
