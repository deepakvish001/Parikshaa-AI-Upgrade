import sys
import json


class TableError(Exception):
    """This one table cannot be copied."""


class SourceDown(Exception):
    """The whole storage cannot be reached."""


def sync_tables(tables, marks, copy):
    state, report, down = {}, [], False
    for table in tables:
        name, note = table["name"], ""
        blockers = [p for p in table["needs"] if state[p] != "ok"]
        if down:
            state[name] = "not tried"
        elif blockers:
            state[name], note = "waiting", blockers[0]
        else:
            try:
                mark = copy(name, marks.setdefault(name, 0))
                state[name] = "ok"
                if mark is not None:
                    marks[name] = mark
            except TableError as problem:
                state[name], note = "failed", str(problem)
            except SourceDown:
                state[name], note, down = "failed", "source down", True
        report.append([name, state[name], note])
    good = sum(s == "ok" for s in state.values())
    if down:
        night = "down"
    elif good == len(tables):
        night = "good"
    else:
        night = "partial" if good else "failed"
    return {"tables": report, "night": night}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        marks = {}
        for plan in case["nights"]:
            asked = []

            def copy(name, since):
                asked.append([name, since])
                if len(asked) > 1000:
                    sys.exit("more than 1000 calls of copy: does your loop end?")
                what = plan[name]
                if "error" in what:
                    raise TableError(what["error"])
                if "down" in what:
                    raise SourceDown()
                return what["mark"]

            report = sync_tables(case["tables"], marks, copy)
            print(json.dumps({"report": report, "asked": asked, "marks": marks}, sort_keys=True))


main()
