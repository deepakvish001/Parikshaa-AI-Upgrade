import json


def build(name, result, ran):
    """One tool of the hotel: it notes that it ran and gives its result."""

    def run(args):
        ran.append(name)
        return result

    return run


def answer_turn(tools, calls):
    def plain(name):
        for sign in " -_.":
            name = name.replace(sign, "")
        return name.lower()

    near = {plain(name): name for name in tools}
    answers = []
    for call in calls:
        name = near.get(plain(call["tool"]), call["tool"])
        if name in tools:
            answers.append({"id": call["id"], "ok": True, "result": tools[name](call["args"])})
        else:
            answers.append({
                "id": call["id"], "ok": False, "error": "unknown_tool",
                "did_you_mean": near.get(plain(name)), "tools": sorted(tools),
            })
    return answers


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        ran = []
        tools = {name: build(name, result, ran) for name, result in case["tools"].items()}
        answers = answer_turn(tools, case["calls"])
        print(json.dumps({"answers": answers, "ran": ran}, sort_keys=True))


main()
