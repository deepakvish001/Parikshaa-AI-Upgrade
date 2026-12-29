import json


class BadInput(Exception):
    """The tool says that one field has a value it cannot take."""

    def __init__(self, field, allowed):
        super().__init__("400")
        self.field, self.allowed = field, allowed


class Busy(Exception):
    """The hotel's system has no time at the moment."""


def build(what, runs):
    """One tool of the hotel, which does what the case says."""

    def tool(args):
        runs.append(1)
        if "gives" in what:
            return what["gives"]
        if "bad" in what:
            raise BadInput(*what["bad"])
        if "busy" in what:
            raise Busy("503 from the hotel system")
        kinds = {"KeyError": KeyError, "ValueError": ValueError, "RuntimeError": RuntimeError, "TimeoutError": TimeoutError}
        kind, text = what["breaks"]
        raise kinds[kind](text)

    return tool


def run_for_model(tool, args, log):
    # TODO: run the tool once and turn each kind of failure into a useful reply
    return {"ok": True, "result": None}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        log, runs = [], []
        reply = run_for_model(build(case["tool"], runs), case["args"], log)
        print(json.dumps({"reply": reply, "log": log, "runs": len(runs)}, sort_keys=True))


main()
