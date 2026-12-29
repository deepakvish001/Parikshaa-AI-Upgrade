import json


def build(name, result, ran):
    """One tool of the hotel: it notes that it ran and gives its result."""

    def run(args):
        ran.append(name)
        return result

    return run


def answer_turn(tools, calls):
    # TODO: one answer for each call, also for a tool that does not exist
    return []


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        ran = []
        tools = {name: build(name, result, ran) for name, result in case["tools"].items()}
        answers = answer_turn(tools, case["calls"])
        print(json.dumps({"answers": answers, "ran": ran}, sort_keys=True))


main()
