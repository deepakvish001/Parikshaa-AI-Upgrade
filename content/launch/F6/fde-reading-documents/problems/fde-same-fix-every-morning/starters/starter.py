import json


class Memory:
    def __init__(self, habits, proof):
        # TODO: what do you need to keep?
        self.habits, self.proof = habits, proof

    def show(self, paper):
        # TODO: person, habit or model for each field
        return {field: {"value": text, "by": "model"} for field, text in paper["fields"].items()}

    def fix(self, paper_id, field, value):
        # TODO
        pass


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        memory = Memory(case["habits"], case["proof"])
        shown = []
        for event in case["events"]:
            if "show" in event:
                shown.append(memory.show(event["show"]))
            else:
                memory.fix(event["fix"]["id"], event["fix"]["field"], event["fix"]["value"])
        print(json.dumps(shown, sort_keys=True))


main()
