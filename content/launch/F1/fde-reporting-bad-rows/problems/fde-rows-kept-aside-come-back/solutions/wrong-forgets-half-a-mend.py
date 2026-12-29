import json


def check(cells):
    """The problems of a row; an empty list for a good one."""
    problems = []
    if not cells["id"]:
        problems.append("no id")
    if cells["class"] not in {str(k) for k in range(1, 13)}:
        problems.append("class not 1 to 12")
    if not cells["age"]:
        problems.append("no age")
    return problems


class Desk:
    def __init__(self):
        self.records = {}
        self.aside = {}

    def take_file(self, number, rows):
        brought = {r["cells"]["id"] for r in rows if r["cells"]["id"]}
        for held in self.aside.values():
            if held["state"] == "waiting" and held["cells"]["id"] in brought:
                held["state"] = "replaced"
        names = []
        for r in rows:
            cells = dict(r["cells"])
            if check(cells):
                name = f"{number}-{r['row']}"
                self.aside[name] = {"file": number, "cells": cells, "state": "waiting"}
                names.append(name)
            else:
                self.records[cells["id"]] = (number, cells)
        return names

    def take_fixes(self, fixes):
        return [[f["hold"], *self.mend(f)] for f in fixes]

    def mend(self, fix):
        held = self.aside.get(fix["hold"])
        if held is None:
            return "unknown", []
        if held["state"] != "waiting":
            return held["state"], []
        mended = {**held["cells"], **fix["cells"]}
        problems = check(mended)
        if problems:
            return "waiting", problems
        held["cells"] = mended
        child = held["cells"]["id"]
        if child in self.records and self.records[child][0] >= held["file"]:
            held["state"] = "replaced"
            return "replaced", []
        self.records[child] = (held["file"], held["cells"])
        held["state"] = "done"
        return "loaded", []

    def report(self):
        return {
            "children": {child: cells for child, (_, cells) in self.records.items()},
            "waiting": {name: check(h["cells"]) for name, h in self.aside.items() if h["state"] == "waiting"},
        }


def main():
    for _ in range(int(input())):
        desk, answers = Desk(), []
        for step in json.loads(input()):
            if "file" in step:
                answers.append(desk.take_file(step["file"], step["rows"]))
            else:
                answers.append(desk.take_fixes(step["fixes"]))
        print(json.dumps({"steps": answers, "report": desk.report()}, sort_keys=True))


main()
