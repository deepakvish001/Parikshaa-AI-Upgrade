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
        # TODO: what must the desk remember?
        pass
    def take_file(self, number, rows):
        return []
    def take_fixes(self, fixes):
        return []
    def report(self):
        return {"children": {}, "waiting": {}}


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
