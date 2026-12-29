import sys
import json


class TableError(Exception):
    """This one table cannot be copied."""


class SourceDown(Exception):
    """The whole storage cannot be reached."""


def sync_tables(tables, marks, copy):
    # TODO: one bad table must not stop the night
    report = []
    for table in tables:
        marks[table["name"]] = copy(table["name"], marks.get(table["name"], 0))
        report.append([table["name"], "ok", ""])
    return {"tables": report, "night": "good"}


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
