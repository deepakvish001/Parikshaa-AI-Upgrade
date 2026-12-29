import sys
import json


def build(does, rooms, bills):
    """One tool of the hotel: a function of one dict."""

    def run(args):
        if not isinstance(args, dict):
            sys.exit("a tool was called without a dict of arguments")
        if does == "due":
            return bills.get(args.get("bill"), 0)
        if does == "to_clean":
            return sorted(room for room, status in rooms.items() if status == "dirty")
        status = rooms.get(args.get("room"))
        if does == "status":
            return status
        return "Room %s is %s." % (args.get("room"), status or "not known")

    return run


def answer_calls(tools, calls):
    # TODO: find the tool of each call by its name, run it, keep the call's id
    return []


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        tools = [{"name": x["name"], "run": build(x["does"], case["rooms"], case["bills"])} for x in case["tools"]]
        print(json.dumps(answer_calls(tools, case["calls"]), sort_keys=True))


main()
